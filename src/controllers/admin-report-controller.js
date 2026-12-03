import * as reportModel from '../models/report-model.js';
import { reportsPage } from '../views/admin-views.js';
import { notFoundPage } from '../views/view.js';
import { sendHtml, sendRedirect } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';

export async function list({ response, query, user }) {
  const reports = await reportModel.findAll();
  return sendHtml(response, 200, reportsPage({ user, reports, message: query.get('msg') }));
}

export async function close({ response, params }) {
  const id = parseId(params.id);
  const updated = id ? await reportModel.markAsClosed(id) : false;

  if (!updated) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/reports?msg=closed');
}

export async function remove({ response, params }) {
  const id = parseId(params.id);
  const deleted = id ? await reportModel.remove(id) : false;

  if (!deleted) {
    return sendHtml(response, 404, notFoundPage());
  }

  return sendRedirect(response, '/admin/reports?msg=deleted');
}
