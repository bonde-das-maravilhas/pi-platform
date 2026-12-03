import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};


const SRC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');


const PUBLIC_FOLDERS = ['assets', 'script', 'styles'];



export async function sendStaticFile(request, url, response) {
  const isFileUrl = url.pathname.startsWith('/src/') || url.pathname.startsWith('/script/');

  if (request.method !== 'GET' || !isFileUrl) {
    return false;
  }

  
  const relativePath = url.pathname.startsWith('/script/')
    ? url.pathname.slice(1)
    : url.pathname.slice('/src/'.length);

  const folder = relativePath.split('/')[0];
  const contentType = MIME_TYPES[path.extname(relativePath).toLowerCase()];

  
  if (relativePath.includes('..') || !PUBLIC_FOLDERS.includes(folder) || !contentType) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Arquivo nao encontrado');
    return true;
  }

  try {
    const content = await fs.readFile(path.join(SRC_DIR, relativePath));
    response.writeHead(200, { 'Content-Type': contentType });
    response.end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Arquivo nao encontrado');
  }

  return true;
}
