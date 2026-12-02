import * as networkModel from '../models/network-model.js';
import { readFormBody, sendJson } from '../utils/http.js';
import { parseId } from '../utils/parse-id.js';
import * as savedRouteModel from '../models/saved-route-model.js';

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

export async function saveRoute({ request, response, user }) {
  const form = await readFormBody(request);
  const originId = parseId(form.get('originId'));
  const destinationId = parseId(form.get('destinationId'));
  if (!originId || !destinationId || originId === destinationId) {
    return sendJson(response, 400, { error: 'Escolha duas estações diferentes.' });
  }
  const route = await networkModel.planRoute(originId, destinationId);
  if (!route.available) {
    return sendJson(response, 400, { error: 'Não foi possível salvar uma rota indisponível.' });
  }
  if (await savedRouteModel.exists(user.id, originId, destinationId)) {
    return sendJson(response, 409, { error: 'Você já salvou essa rota.' });
  }
  const id = await savedRouteModel.create(user.id, originId, destinationId);
  return sendJson(response, 201, { id, message: 'Rota salva no seu perfil.' });
}
