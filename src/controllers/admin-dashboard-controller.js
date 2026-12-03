import * as lineModel from '../models/line-model.js';
import * as reportModel from '../models/report-model.js';
import * as statsModel from '../models/stats-model.js';
import { dashboardPage } from '../views/admin-views.js';
import { readFormBody, sendHtml, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';

const LINE_STATUSES = ['normal', 'warning', 'critical'];

export function goToDashboard({ response }) {
  return sendRedirect(response, '/admin/dashboard');
}

export async function show({ response, user, query }) {
  const lines = await lineModel.findAllWithStatus();
  const reports = await reportModel.findRecent(3);

  const stats = {
    members: await statsModel.countUsers(),
    alerts: await statsModel.countAlerts(),
    posts: await statsModel.countPosts(),
    reports: await statsModel.countReports(),
  };

  return sendHtml(
    response,
    200,
    dashboardPage({ user, lines, reports, stats, message: query.get('msg') })
  );
}

export async function updateLineStatus({ request, response, params }) {
  const id = parseId(params.id);

  if (!id) {
    return sendHtml(response, 404, '<h1>404 - Linha não encontrada</h1>');
  }

  const form = await readFormBody(request);
  const status = form.get('status');

  if (!LINE_STATUSES.includes(status)) {
    return sendHtml(response, 400, '<h1>400 - Status inválido</h1>');
  }

  const updated = await lineModel.updateStatus(id, status);

  if (!updated) {
    return sendHtml(response, 404, '<h1>404 - Linha não encontrada</h1>');
  }

  return sendRedirect(response, '/admin/dashboard?msg=status-updated');
}
