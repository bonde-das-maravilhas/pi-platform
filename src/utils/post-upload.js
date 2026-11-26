import Busboy from 'busboy';
import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const UPLOAD_DIRECTORY = fileURLToPath(new URL('../assets/uploads/posts/', import.meta.url));

const ALLOWED_MEDIA = {
  photo: {
    mediaType: 'image',
    types: new Map([
      ['image/jpeg', '.jpg'],
      ['image/png', '.png'],
      ['image/webp', '.webp'],
    ]),
  },
  video: {
    mediaType: 'video',
    types: new Map([
      ['video/mp4', '.mp4'],
      ['video/webm', '.webm'],
    ]),
  },
};

export class PostUploadError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PostUploadError';
  }
}

export async function readPostMultipart(request) {
  await mkdir(UPLOAD_DIRECTORY, { recursive: true });

  let busboy;
  try {
    busboy = Busboy({
      headers: request.headers,
      limits: { fileSize: MAX_FILE_SIZE, files: 3, fields: 5, parts: 7, fieldSize: 600 },
    });
  } catch {
    throw new PostUploadError('Envie o formulário de publicação novamente.');
  }

  return new Promise((resolve, reject) => {
    const fields = {};
    const attachments = [];
    const fileTasks = [];
    const diskPaths = [];
    const usedFields = new Set();
    let parseError = null;
    let settled = false;

    const cleanupAndReject = async (error) => {
      if (settled) return;
      settled = true;
      await Promise.all(fileTasks);
      await Promise.all(diskPaths.map((filePath) => rm(filePath, { force: true })));
      reject(error);
    };

    busboy.on('field', (name, value, info) => {
      if (
        info.valueTruncated ||
        !['lineId', 'situation', 'content', 'returnTo'].includes(name) ||
        Object.hasOwn(fields, name)
      ) {
        parseError = new PostUploadError('Os dados do formulário são inválidos.');
        return;
      }
      fields[name] = value;
    });

    busboy.on('file', (fieldName, stream, info) => {
      if (!info.filename) {
        stream.resume();
        return;
      }

      const media = ALLOWED_MEDIA[fieldName];
      const extension = media?.types.get(String(info.mimeType ?? '').toLowerCase());
      if (!media || !extension || usedFields.has(fieldName)) {
        parseError = new PostUploadError('Use uma foto JPG, PNG ou WEBP e um vídeo MP4 ou WEBM.');
        stream.resume();
        return;
      }

      usedFields.add(fieldName);
      const fileName = `${randomUUID()}${extension}`;
      const diskPath = path.join(UPLOAD_DIRECTORY, fileName);
      const publicPath = `/src/assets/uploads/posts/${fileName}`;
      diskPaths.push(diskPath);
      let truncated = false;

      stream.on('limit', () => {
        truncated = true;
        parseError = new PostUploadError('Cada arquivo pode ter no máximo 20 MB.');
      });

      const task = pipeline(stream, createWriteStream(diskPath, { flags: 'wx' }))
        .then(() => {
          if (truncated) {
            return rm(diskPath, { force: true });
          }
          attachments.push({ mediaType: media.mediaType, filePath: publicPath, diskPath });
        })
        .catch((error) => {
          parseError = error;
        });
      fileTasks.push(task);
    });

    busboy.on('fieldsLimit', () => {
      parseError = new PostUploadError('O formulário contém campos demais.');
    });
    busboy.on('filesLimit', () => {
      parseError = new PostUploadError('Adicione no máximo uma foto e um vídeo.');
    });
    busboy.on('partsLimit', () => {
      parseError = new PostUploadError('O formulário contém dados demais.');
    });

    busboy.on('error', (error) => {
      void cleanupAndReject(error);
    });
    busboy.on('close', async () => {
      await Promise.all(fileTasks);
      if (parseError) {
        await cleanupAndReject(parseError);
        return;
      }

      settled = true;
      resolve({
        fields,
        attachments: attachments.map(({ mediaType, filePath }) => ({ mediaType, filePath })),
        files: attachments,
      });
    });
    request.on('aborted', () => {
      void cleanupAndReject(new PostUploadError('O envio foi interrompido.'));
    });

    request.pipe(busboy);
  });
}

export async function removePostUploads(files) {
  await Promise.all(files.map((file) => rm(file.diskPath, { force: true })));
}

export function getStoredPostUploadPath(publicPath) {
  const fileName = typeof publicPath === 'string'
    ? publicPath.slice('/src/assets/uploads/posts/'.length)
    : '';
  if (
    publicPath !== `/src/assets/uploads/posts/${fileName}` ||
    !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}\.(jpg|png|webp|mp4|webm)$/i.test(fileName)
  ) {
    throw new Error('O caminho do arquivo anexado não é válido.');
  }

  return path.join(UPLOAD_DIRECTORY, fileName);
}

export async function removeStoredPostUpload(publicPath) {
  await rm(getStoredPostUploadPath(publicPath), { force: true });
}
