import * as userModel from '../models/user-model.js';
import * as sessionModel from '../models/session-model.js';
import { validateLogin, validateRegistration } from '../validators/auth-validator.js';
import { loginPage, registerPage } from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { checkPassword, hashPassword } from '../utils/password.js';
import { createToken, hashToken } from '../utils/token.js';
import { expiredSessionCookie, readCookies, sessionCookie } from '../utils/cookies.js';

const SESSION_DAYS = 7;

function safeNext(next) {

  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/perfil';
}

async function showLoginPage(response, { next, error, email = '' } = {}) {
  return sendHtml(response, error ? 400 : 200, loginPage({ next, error, email }));
}

async function showRegisterPage(response, { error, status = 200, values = {} } = {}) {
  return sendHtml(response, status, registerPage({ error, values }));
}

export async function showLogin({ response, query, user }) {
  const next = safeNext(query.get('next'));

  if (user) {
    return sendRedirect(response, next);
  }

  return showLoginPage(response, { next });
}

export async function showRegister({ response, user }) {
  if (user) {
    return sendRedirect(response, '/perfil');
  }

  return showRegisterPage(response);
}

export async function register({ request, response }) {
  const form = await readFormBody(request);
  const values = {
    name: form.get('nome'),
    email: form.get('email'),
    confirmEmail: form.get('confirmar-email'),
  };
  const { error, value } = validateRegistration({
    name: form.get('nome'),
    email: form.get('email'),
    confirmEmail: form.get('confirmar-email'),
    password: form.get('senha'),
    confirmPassword: form.get('confirmar-senha'),
  });

  if (error) {
    return showRegisterPage(response, { status: 400, error, values });
  }

  try {
    const user = await userModel.create({
      name: value.name,
      email: value.email,
      passwordHash: await hashPassword(value.password),
      role: 'customer',
    });

    const token = createToken();
    await sessionModel.create(user.id, hashToken(token), SESSION_DAYS);
    response.setHeader(
      'Set-Cookie',
      sessionCookie(token, SESSION_DAYS * 24 * 60 * 60)
    );

    return sendRedirect(response, '/perfil');
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return showRegisterPage(response, {
        status: 409,
        error: 'Este email já está cadastrado',
        values,
      });
    }

    throw error;
  }
}

export async function login({ request, response, query }) {
  const next = safeNext(query.get('next'));
  const form = await readFormBody(request);
  const { error, value } = validateLogin({
    email: form.get('email'),
    password: form.get('password'),
  });

  if (error) {
    return showLoginPage(response, { next, error, email: form.get('email') });
  }

  const credentials = await userModel.findCredentialsByEmail(value.email);
  const passwordMatches =
    credentials && (await checkPassword(value.password, credentials.passwordHash));

  if (!passwordMatches) {
    return sendHtml(
      response,
      401,
      loginPage({
        next,
        email: value.email,
        error: 'Email ou senha inválidos',
      })
    );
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
  return sendRedirect(response, '/perfil');
}
