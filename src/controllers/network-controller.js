import * as networkModel from '../models/network-model.js';
import { sendJson } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';

export async function stations({ response, query }) {
  const term = query.get('term')?.trim() ?? '';
  if (term.length < 2) {
    return sendJson(response, 200, []);
  }

  return sendJson(response, 200, await networkModel.findStations(term));
}

export async function route({ response, query }) {
  const originId = parseId(query.get('from'));
  const destinationId = parseId(query.get('to'));
  if (!originId || !destinationId) {
    return sendJson(response, 400, { error: 'Selecione as estações de origem e destino.' });
  }

  return sendJson(response, 200, await networkModel.planRoute(originId, destinationId));
}
