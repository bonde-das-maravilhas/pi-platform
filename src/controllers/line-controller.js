import * as lineModel from '../models/line-model.js';
import { linePage, linesPage, notFoundPage } from '../views/view.js';
import { sendHtml, sendJson } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';

export async function list({ response }) {
  const lines = await lineModel.findAll({});
  return sendHtml(response, 200, linesPage(lines));
}


export async function search({ response, query }) {
  const term = query.get('term');
  const lines = await lineModel.findAll({ search: term ? term.trim() : '' });
  return sendHtml(response, 200, linesPage(lines));
}

export async function suggestions({ response, query }) {
  const term = query.get('term')?.trim() ?? '';
  const normalizedTerm = term.replace(/^linha\s*/i, '').trim();
  const lines = await lineModel.findAll({ search: normalizedTerm });

  return sendJson(response, 200, lines.slice(0, 7));
}

export async function statuses({ response }) {
  const lines = await lineModel.findAllWithStatus();
  return sendJson(response, 200, lines.map(({ lineNumber, status }) => ({ lineNumber, status })));
}


export async function show({ response, query }) {
  const number = parseId(query.get('number'));

  if (!number) {
    return sendHtml(response, 404, notFoundPage());
  }

  const line = await lineModel.findByNumber(number);

  if (!line) {
    return sendHtml(response, 404, notFoundPage());
  }

  const lines = await lineModel.findAllWithStatus();
  return sendHtml(response, 200, linePage(line, lines));
}
