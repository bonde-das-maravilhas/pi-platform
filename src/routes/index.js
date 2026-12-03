import { pageRoutes } from './page-routes.js';
import { lineRoutes } from './line-routes.js';
import { networkRoutes } from './network-routes.js';
import { adminRoutes } from './admin-routes.js';
import * as sessionModel from '../models/session-model.js';
import { adminPage, notFoundPage } from '../views/view.js';
import { sendHtml, sendRedirect } from '../utils/http.js';
import { handleError } from '../utils/handle-error.js';
import { readCookies } from '../utils/cookies.js';
import { hashToken } from '../utils/token.js';
import { sendStaticFile } from '../utils/static.js';

const routes = [...pageRoutes, ...lineRoutes, ...networkRoutes, ...adminRoutes];

function matchPath(pattern, path) {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) {
    return null;
  }

  const params = {};

  for (let index = 0; index < patternParts.length; index++) {
    const patternPart = patternParts[index];
    const pathPart = pathParts[index];

    if (patternPart.startsWith(':')) {
      params[patternPart.slice(1)] = pathPart;
    } else if (patternPart !== pathPart) {
      return null;
    }
  }

  return params;
}


async function findCurrentUser(request) {
  const token = readCookies(request).session;
  return token ? sessionModel.findUserByTokenHash(hashToken(token)) : null;
}

export async function router(request, response) {
  
  const allowedMethods = [];

  try {
    
    const url = new URL(request.url, `http://${request.headers.host}`);

    
    if (await sendStaticFile(request, url, response)) {
      return;
    }

    for (const route of routes) {
      const params = matchPath(route.path, url.pathname);

      if (!params) {
        continue;
      }

      if (route.method !== request.method) {
        allowedMethods.push(route.method);
        continue;
      }

      const user = route.access || route.optionalAuth ? await findCurrentUser(request) : null;

      
      
      
      if (route.access && !user) {
        const next =
          request.method === 'GET' ? `?next=${url.pathname}`
            : '';

        const loginPath = route.access === 'admin' ? '/admin/login' : '/login';
        return sendRedirect(response, `${loginPath}${next}`);
      }

      if (route.access === 'admin' && user.role !== 'admin') {
        return sendHtml(response, 403, adminPage());
      }

      return await route.handler({ request, response, params, query: url.searchParams, user });
    }

    if (allowedMethods.length > 0) {
      response.setHeader('Allow', allowedMethods.join(', '));
      return sendHtml(response, 405, '<h1>405 - Método não permitido</h1>');
    }

    return sendHtml(response, 404, notFoundPage());
  } catch (error) {
    return handleError(response, error);
  }
}
