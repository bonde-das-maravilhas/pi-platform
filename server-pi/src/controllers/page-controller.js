import {
  aboutPage,
  alertsPage,
  commentPage,
  communityPage,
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

export function home({ response }) {
  return sendHtml(response, 200, homePage());
}

export async function map({ response }) {
  const lines = await lineModel.findAll({ search: '' });
  return sendHtml(response, 200, mapPage(lines));
}

export function profile({ response, user }) {
  return sendHtml(response, 200, profilePage(user));
}

export function profilePosts({ response, user }) {
  return sendHtml(response, 200, profilePostsPage(user));
}

export function profileRoutes({ response, user }) {
  return sendHtml(response, 200, profileRoutesPage(user));
}

export function forgotPassword({ response }) {
  return sendHtml(response, 200, forgotPasswordPage());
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

export function community({ response }) {
  return sendHtml(response, 200, communityPage());
}

export function comments({ response }) {
  return sendHtml(response, 200, commentPage());
}

export function alerts({ response }) {
  return sendHtml(response, 200, alertsPage());
}


