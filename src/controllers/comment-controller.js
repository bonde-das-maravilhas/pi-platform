import * as commentModel from '../models/comment-model.js';
import * as postModel from '../models/post-model.js';
import { commentDetailPage, notFoundPage } from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';
import * as lineModel from '../models/line-model.js';

async function renderPostComments(response, { postId, user, error, value = '', message, status = 200 }) {
  const post = postId
    ? await postModel.findById(postId, user?.id)
    : await postModel.findLatest(user?.id);
  if (postId && !post) {
    return sendHtml(response, 404, notFoundPage());
  }

  const comments = post
    ? await commentModel.findByPostId(post.id, user ? user.id : null)
    : [];
  const lines = await lineModel.findAllWithStatus();

  return sendHtml(response, status, commentDetailPage({ post, comments, lines, user, error, value, message }));
}

export async function show({ response, query, user }) {
  const rawPostId = query.get('postId');
  const postId = rawPostId ? parseId(rawPostId) : null;
  if (rawPostId && !postId) {
    return sendHtml(response, 404, notFoundPage());
  }

  return renderPostComments(response, { postId, user, message: query.get('msg') });
}

export async function create({ request, response, user }) {
  const form = await readFormBody(request);
  const postId = parseId(form.get('postId'));
  const content = String(form.get('content') ?? '').trim();

  if (!postId) {
    return renderPostComments(response, {
      user,
      error: 'Selecione uma publicação válida.',
      status: 400,
    });
  }

  const post = await postModel.findById(postId);
  if (!post) {
    return sendHtml(response, 404, notFoundPage());
  }

  if (!content || content.length > 500) {
    return renderPostComments(response, {
      postId,
      user,
      error: 'Escreva um comentário com até 500 caracteres.',
      value: content,
      status: 400,
    });
  }

  await commentModel.create({ postId, userId: user.id, content });
  return sendRedirect(response, `/comentarios?postId=${postId}&msg=created`);
}
