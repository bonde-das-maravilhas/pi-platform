import * as userModel from '../models/user-model.js';
import * as sessionModel from '../models/session-model.js';
import * as favoriteModel from '../models/favorite-model.js';
import * as lineModel from '../models/line-model.js';
import { validateMember } from '../validators/member-validator.js';
import { memberDeletePage, memberEditPage, membersPage } from '../views/admin-views.js';
import { notFoundPage } from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { hashPassword } from '../utils/password.js';
import { parseId } from '../utils/parse-id.js';


async function findMemberFromParams(params) {
  const id = parseId(params.id);
  return id ? userModel.findById(id) : undefined;
}

export async function list({ response, query, user }) {
  const term = query.get('search');
  const search = term ? term.trim() : '';
  const sort = query.get('sort') === 'desc' ? 'desc' : 'asc';

  const users = await userModel.findAll({ search, sort });
  const favorites = await favoriteModel.findAllWithLines();

  
  const members = users.map((member) => ({
    ...member,
    favorites: favorites.filter((favorite) => favorite.userId === member.id),
  }));

  return sendHtml(
    response,
    200,
    membersPage({ user, members, search, sort, message: query.get('msg') })
  );
}

export async function editForm({ response, params, user }) {
  const member = await findMemberFromParams(params);

  if (!member) {
    return sendHtml(response, 404, notFoundPage());
  }

  const lines = await lineModel.findAll({});
  const selectedIds = await favoriteModel.findLineIdsByUser(member.id);

  return sendHtml(response, 200, memberEditPage({ user, member, lines, selectedIds }));
}

export async function update({ request, response, params, user }) {
  const member = await findMemberFromParams(params);

  if (!member) {
    return sendHtml(response, 404, notFoundPage());
  }

  const form = await readFormBody(request);
  const lines = await lineModel.findAll({});

  
  const selectedIds = lines
    .filter((line) => form.get(`favorite-${line.id}`) !== null)
    .map((line) => line.id);

  const typed = {
    name: form.get('name'),
    email: form.get('email'),
    role: form.get('role'),
    password: form.get('password'),
  };

  
  function showError(status, error) {
    const formMember = {
      ...member,
      name: typed.name ?? '',
      email: typed.email ?? '',
      role: typed.role ?? member.role,
    };

    return sendHtml(
      response,
      status,
      memberEditPage({ user, member: formMember, lines, selectedIds, error })
    );
  }

  const { error, value } = validateMember(typed);

  if (error) {
    return showError(400, error);
  }

  
  if (member.id === user.id && value.role !== member.role) {
    return showError(409, 'Você não pode mudar o seu próprio nível de acesso');
  }

  try {
    await userModel.update(member.id, value);
  } catch (updateError) {
    if (updateError.code === 'ER_DUP_ENTRY') {
      return showError(409, 'Este email já está cadastrado');
    }

    throw updateError;
  }

  if (value.password) {
    await userModel.updatePassword(member.id, await hashPassword(value.password));

    
    if (member.id !== user.id) {
      await sessionModel.removeByUser(member.id);
    }
  }

  await favoriteModel.replaceForUser(member.id, selectedIds);

  return sendRedirect(response, '/admin/members?msg=updated');
}


export async function confirmDelete({ response, params, user }) {
  const member = await findMemberFromParams(params);

  if (!member) {
    return sendHtml(response, 404, notFoundPage());
  }

  const blocked = member.id === user.id;
  const linked = blocked ? null : await userModel.countLinkedData(member.id);

  return sendHtml(response, 200, memberDeletePage({ user, member, linked, blocked }));
}

export async function remove({ response, params, user }) {
  const member = await findMemberFromParams(params);

  if (!member) {
    return sendHtml(response, 404, notFoundPage());
  }

  
  if (member.id === user.id) {
    return sendHtml(
      response,
      409,
      memberDeletePage({ user, member, linked: null, blocked: true })
    );
  }

  
  await userModel.remove(member.id);

  return sendRedirect(response, '/admin/members?msg=deleted');
}
