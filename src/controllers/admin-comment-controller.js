import * as commentModel from '../models/comment-model.js';
import * as postModel from '../models/post-model.js';
import { commentsPage } from '../views/admin-views.js';
import { notFoundPage } from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';
import { getStoredPostUploadPath, removeStoredPostUpload } from '../utils/post-upload.js';

export async function list({ response, query, user }) {
  const term = query.get('search');
  const search = term ? term.trim() : '';

  const [comments, posts, pending] = await Promise.all([
    commentModel.findAll({ search }),
    postModel.findForAdmin({ search }),
    commentModel.countPending(),
  ]);

  return sendHtml(
    response,
    200,
    commentsPage({ user, comments, posts, pending, search, message: query.get('msg') })
  );
}

export async function verify({ response, params }) {
  const id = parseId(params.id);
  const updated = id ? await commentModel.markAsVerified(id) : false;

  if (!updated) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/comments?msg=verified');
}

export async function edit({ request, response, params }) {
  const id = parseId(params.id);
  const form = await readFormBody(request);
  const content = String(form.get('content') ?? '').trim();

  if (!id) {
    return sendHtml(response, 404, notFoundPage());
  }

  if (!content || content.length > 500) {
    return sendRedirect(response, '/admin/comments?msg=invalid-edit');
  }

  const updated = await commentModel.updateContent(id, content);
  if (!updated) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/comments?msg=edited');
}

export async function remove({ response, params }) {
  const id = parseId(params.id);
  const deleted = id ? await commentModel.remove(id) : false;

  if (!deleted) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/comments?msg=deleted');
}

export async function editPost({ request, response, params }) {
  const id = parseId(params.id);
  const form = await readFormBody(request);
  const content = String(form.get('content') ?? '').trim();

  if (!id) {
    return sendHtml(response, 404, notFoundPage());
  }

  if (!content || content.length > 500) {
    return sendRedirect(response, '/admin/comments?msg=invalid-post-edit');
  }

  const updated = await postModel.updateContent(id, content);
  if (!updated) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/comments?msg=post-edited');
}

export async function removePostAttachment({ response, params }) {
  const postId = parseId(params.id);
  const attachmentId = parseId(params.attachmentId);
  if (!postId || !attachmentId) {
    return sendHtml(response, 404, notFoundPage());
  }

  const filePath = await postModel.findAttachment(postId, attachmentId);
  if (!filePath) {
    return sendHtml(response, 404, notFoundPage());
  }
  getStoredPostUploadPath(filePath);

  const removedPath = await postModel.removeAttachment(postId, attachmentId);
  if (!removedPath) {
    return sendHtml(response, 404, notFoundPage());
  }
  await removeStoredPostUpload(removedPath);

  return sendRedirect(response, '/admin/comments?msg=attachment-deleted');
}
