import * as commentModel from '../models/comment-model.js';
import { commentsPage } from '../views/admin-views.js';
import { notFoundPage } from '../views/view.js';
import { sendHtml, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';

export async function list({ response, query, user }) {
  const term = query.get('search');
  const search = term ? term.trim() : '';

  const comments = await commentModel.findAll({ search });
  const pending = await commentModel.countPending();

  return sendHtml(
    response,
    200,
    commentsPage({ user, comments, pending, search, message: query.get('msg') })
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

export async function remove({ response, params }) {
  const id = parseId(params.id);
  const deleted = id ? await commentModel.remove(id) : false;

  if (!deleted) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/comments?msg=deleted');
}
