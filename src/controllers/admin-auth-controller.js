import * as userModel from '../models/user-model.js';
import * as sessionModel from '../models/session-model.js';
import { validateLogin } from '../validators/auth-validator.js';
import { adminLoginPage } from '../views/admin-views.js';
import { adminPage } from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { checkPassword } from '../utils/password.js';
import { createToken, hashToken } from '../utils/token.js';
import { expiredSessionCookie, readCookies, sessionCookie } from '../utils/cookies.js';

const SESSION_DAYS = 7;



function safeNext(next) {
  
  const isAdminPath = next && next.startsWith('/admin');
  return isAdminPath ? next : '/admin/dashboard';
}

export function showLogin({ response, query }) {
  const next = safeNext(query.get('next'));
  return sendHtml(response, 200, adminLoginPage({ next }));
}

export async function login({ request, response, query }) {
  const next = safeNext(query.get('next'));
  const form = await readFormBody(request);

  const { error, value } = validateLogin({
    email: form.get('email'),
    password: form.get('password'),
  });

  if (error) {
    return sendHtml(response, 400, adminLoginPage({ next, error }));
  }

  const credentials = await userModel.findCredentialsByEmail(value.email);
  const passwordMatches =
    credentials && (await checkPassword(value.password, credentials.passwordHash));

  
  
  if (!passwordMatches) {
    return sendHtml(response, 401, adminLoginPage({ next, error: 'Email ou senha inválidos' }));
  }

  
  if (credentials.role !== 'admin') {
    return sendHtml(response, 403, adminPage());
  }

  const token = createToken();
  await sessionModel.create(credentials.id, hashToken(token), SESSION_DAYS);

  
  
  response.setHeader(
    'Set-Cookie',
    sessionCookie(token, SESSION_DAYS * 24 * 60 * 60)
  );

  return sendRedirect(response, next);
}

export async function logout({ request, response }) {
  const token = readCookies(request).session;

  if (token) {
    await sessionModel.remove(hashToken(token));
  }

  
  response.setHeader('Set-Cookie', expiredSessionCookie());
  return sendRedirect(response, '/admin/login');
}
