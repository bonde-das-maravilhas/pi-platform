import * as lineController from '../controllers/line-controller.js';

export const lineRoutes = [
  { method: 'GET', path: '/lines', handler: lineController.list },
  { method: 'GET', path: '/lines/suggestions', handler: lineController.suggestions },
  { method: 'GET', path: '/lines/statuses', handler: lineController.statuses },
  { method: 'GET', path: '/lines/search', handler: lineController.search },
  { method: 'GET', path: '/line', handler: lineController.show },
];
