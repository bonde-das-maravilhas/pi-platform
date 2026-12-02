import * as networkController from '../controllers/network-controller.js';

export const networkRoutes = [
  { method: 'GET', path: '/network/stations', handler: networkController.stations },
  { method: 'GET', path: '/network/route', handler: networkController.route },
  { method: 'POST', path: '/network/saved-routes', handler: networkController.saveRoute, access: 'authenticated' },
];
