import {
  aboutPage,
  alertsPage,
  communityFeedPage,
  faqPage,
  forgotPasswordPage,
  homePage,
  mapPage,
  privacyPage,
  profilePage,
  profilePostsPage,
  profileRoutesPage,
  termsPage,
} from '../views/view.js';
import { sendHtml } from '../utils/http.js';
import * as lineModel from '../models/line-model.js';
import * as postModel from '../models/post-model.js';
import * as networkModel from '../models/network-model.js';

export async function home({ response, user, query }) {
  const [lines, posts, network] = await Promise.all([
    lineModel.findAllWithStatus(),
    postModel.findRecent(user?.id),
    networkModel.findNetwork(),
  ]);
  return sendHtml(response, 200, homePage({ lines, posts, network, user, message: query.get('msg') }));
}

export async function map({ response }) {
  const network = await networkModel.findNetwork();
  return sendHtml(response, 200, mapPage(network));
}

export function profile({ response, user }) {
  return sendHtml(response, 200, profilePage(user));
}

export async function profilePosts({ response, user }) {
  const [lines, posts] = await Promise.all([
    lineModel.findAllWithStatus(),
    user ? postModel.findByUserId(user.id) : Promise.resolve([]),
  ]);
  return sendHtml(response, 200, profilePostsPage(user, lines, posts));
}

export async function profileRoutes({ response, user }) {
  const lines = await lineModel.findAllWithStatus();
  return sendHtml(response, 200, profileRoutesPage(user, lines));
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


