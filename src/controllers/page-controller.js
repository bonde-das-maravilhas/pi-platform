import {
  aboutPage,
  alertsPage,
  communityFeedPage,
  faqPage,
  forgotPasswordPage,
  homePage,
  mapPage,
  notFoundPage,
  privacyPage,
  profilePage,
  profilePostsPage,
  profileRoutesPage,
  publicProfilePage,
  publicProfilePostsPage,
  termsPage,
} from '../views/view.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import * as lineModel from '../models/line-model.js';
import * as postModel from '../models/post-model.js';
import * as networkModel from '../models/network-model.js';
import * as userModel from '../models/user-model.js';
import * as savedRouteModel from '../models/saved-route-model.js';
import { parseId } from '../utils/parse-id.js';

export async function home({ response, user, query }) {
  const [lines, posts, network] = await Promise.all([
    lineModel.findAllWithStatus(),
    postModel.findRecent(user?.id),
    networkModel.findNetwork(),
  ]);
  return sendHtml(response, 200, homePage({ lines, posts, network, user, message: query.get('msg') }));
}

export async function map({ response, user }) {
  const network = await networkModel.findNetwork();
  return sendHtml(response, 200, mapPage(network, user));
}

export async function profile({ response, user, query }) {
  const [lines, stats] = await Promise.all([
    lineModel.findAllWithStatus(),
    user ? userModel.findProfileStats(user.id) : Promise.resolve({}),
  ]);
  return sendHtml(response, 200, profilePage(user, lines, stats, query.get('msg')));
}

export async function updateProfile({ request, response, user }) {
  const form = await readFormBody(request);
  const bio = String(form.get('bio') ?? '').trim();
  if (bio.length > 250) {
    return sendRedirect(response, '/perfil?msg=profile-invalid');
  }
  await userModel.updateBio(user.id, bio);
  return sendRedirect(response, '/perfil?msg=profile-updated');
}

export async function profilePosts({ response, user }) {
  const [lines, posts, stats] = await Promise.all([
    lineModel.findAllWithStatus(),
    user ? postModel.findByUserId(user.id) : Promise.resolve([]),
    user ? userModel.findProfileStats(user.id) : Promise.resolve({}),
  ]);
  return sendHtml(response, 200, profilePostsPage(user, lines, posts, stats));
}

export async function profileRoutes({ response, user }) {
  const [lines, stats] = await Promise.all([
    lineModel.findAllWithStatus(),
    user ? userModel.findProfileStats(user.id) : Promise.resolve({}),
  ]);
  const savedRoutes = user ? await savedRouteModel.findByUserId(user.id) : [];
  return sendHtml(response, 200, profileRoutesPage(user, lines, stats, savedRoutes));
}

export async function removeSavedRoute({ response, user, params }) {
  const id = parseId(params.id);
  if (id) await savedRouteModel.remove(user.id, id);
  return sendRedirect(response, '/perfil/rotas');
}

export async function publicProfile({ response, params, user }) {
  const id = parseId(params.id);
  if (!id) {
    return sendHtml(response, 404, notFoundPage());
  }
  if (user && Number(user.id) === id) {
    return sendRedirect(response, '/perfil');
  }

  const profileUser = await userModel.findById(id);
  if (!profileUser) {
    return sendHtml(response, 404, notFoundPage());
  }

  const [lines, stats] = await Promise.all([
    lineModel.findAllWithStatus(),
    userModel.findProfileStats(id),
  ]);
  return sendHtml(response, 200, publicProfilePage(profileUser, lines, stats));
}

export async function publicProfilePosts({ response, params, user }) {
  const id = parseId(params.id);
  if (!id) {
    return sendHtml(response, 404, notFoundPage());
  }
  if (user && Number(user.id) === id) {
    return sendRedirect(response, '/perfil/posts');
  }

  const profileUser = await userModel.findById(id);
  if (!profileUser) {
    return sendHtml(response, 404, notFoundPage());
  }

  const [lines, posts, stats] = await Promise.all([
    lineModel.findAllWithStatus(),
    postModel.findByUserId(id, user?.id ?? 0),
    userModel.findProfileStats(id),
  ]);
  return sendHtml(response, 200, publicProfilePostsPage(profileUser, user, lines, posts, stats));
}

export async function forgotPassword({ response }) {
  const lines = await lineModel.findAllWithStatus();
  return sendHtml(response, 200, forgotPasswordPage({ lines }));
}

export function faq({ response }) {
  return sendHtml(response, 200, faqPage());
}

export function terms({ response }) {
  return sendHtml(response, 200, termsPage());
}

export function privacy({ response }) {
  return sendHtml(response, 200, privacyPage());
}

export function about({ response }) {
  return sendHtml(response, 200, aboutPage());
}

export async function community({ response, user, query }) {
  const [posts, lines] = await Promise.all([
    postModel.findRecent(user?.id),
    lineModel.findAllWithStatus(),
  ]);
  return sendHtml(response, 200, communityFeedPage({ posts, lines, user, message: query.get('msg') }));
}

export async function alerts({ response }) {
  const lines = await lineModel.findAllWithStatus();
  return sendHtml(response, 200, alertsPage(lines));
}


