import * as postModel from '../models/post-model.js';
import { notFoundPage } from '../views/view.js';
import { readFormBody, sendHtml, sendJson, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';
import { PostUploadError, readPostMultipart, removePostUploads } from '../utils/post-upload.js';

const SITUATIONS = new Set(['normal', 'warning', 'critical']);

function wantsJson(request) {
  return request.headers.accept?.includes('application/json') ?? false;
}

function returnTo(fields) {
  const destination = fields?.returnTo;
  if (destination === '/') return '/';
  if (typeof destination === 'string' && /^\/comentarios\?postId=\d+$/.test(destination)) {
    return destination;
  }
  return '/community';
}

export async function create({ request, response, user }) {
  let upload;
  try {
    upload = await readPostMultipart(request);
  } catch (error) {
    if (error instanceof PostUploadError) {
      return sendRedirect(response, '/community?msg=invalid-upload');
    }
    throw error;
  }

  const destination = returnTo(upload.fields);
  const lineId = parseId(upload.fields.lineId);
  const situation = upload.fields.situation;
  const content = String(upload.fields.content ?? '').trim();
  if (!lineId || !SITUATIONS.has(situation) || !content || content.length > 500) {
    await removePostUploads(upload.files);
    return sendRedirect(response, `${destination}?msg=invalid-post`);
  }

  try {
    await postModel.create({
      userId: user.id,
      lineId,
      situation,
      content,
      attachments: upload.attachments,
    });
  } catch (error) {
    await removePostUploads(upload.files);
    throw error;
  }

  return sendRedirect(response, `${destination}?msg=post-created`);
}

export async function react({ request, response, params, user }) {
  const jsonResponse = wantsJson(request);
  const postId = parseId(params.id);
  if (!postId) {
    if (jsonResponse) return sendJson(response, 404, { error: 'Publicação não encontrada.' });
    return sendHtml(response, 404, notFoundPage());
  }

  const form = await readFormBody(request);
  const destination = returnTo({ returnTo: form.get('returnTo') });
  const reaction = form.get('reaction');
  if (!['like', 'dislike'].includes(reaction)) {
    if (jsonResponse) return sendJson(response, 400, { error: 'Reação inválida.' });
    return sendRedirect(response, `${destination}?msg=invalid-reaction`);
  }

  const post = await postModel.findById(postId, user.id);
  if (!post) {
    if (jsonResponse) return sendJson(response, 404, { error: 'Publicação não encontrada.' });
    return sendHtml(response, 404, notFoundPage());
  }

  const result = await postModel.toggleReaction({ postId, userId: user.id, reaction });
  if (jsonResponse) {
    return sendJson(response, 200, result);
  }

  return sendRedirect(response, `${destination}?msg=reaction-updated`);
}
