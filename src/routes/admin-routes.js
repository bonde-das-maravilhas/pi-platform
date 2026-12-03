import * as authController from '../controllers/admin-auth-controller.js';
import * as dashboardController from '../controllers/admin-dashboard-controller.js';
import * as memberController from '../controllers/admin-member-controller.js';
import * as commentController from '../controllers/admin-comment-controller.js';
import * as reportController from '../controllers/admin-report-controller.js';

// access: 'admin' = só entra quem fez login e tem role admin (aula 19).
// Rotas sem access são públicas.
export const adminRoutes = [
  { method: 'GET', path: '/admin/login', handler: authController.showLogin },
  { method: 'POST', path: '/admin/login', handler: authController.login },
  { method: 'POST', path: '/admin/logout', handler: authController.logout, access: 'admin' },

  { method: 'GET', path: '/admin', handler: dashboardController.goToDashboard, access: 'admin' },
  { method: 'GET', path: '/admin/dashboard', handler: dashboardController.show, access: 'admin' },
  { method: 'POST', path: '/admin/lines/:id/status', handler: dashboardController.updateLineStatus, access: 'admin' },

  { method: 'GET', path: '/admin/members', handler: memberController.list, access: 'admin' },
  { method: 'GET', path: '/admin/members/:id/edit', handler: memberController.editForm, access: 'admin' },
  { method: 'POST', path: '/admin/members/:id/edit', handler: memberController.update, access: 'admin' },
  { method: 'GET', path: '/admin/members/:id/delete', handler: memberController.confirmDelete, access: 'admin' },
  { method: 'POST', path: '/admin/members/:id/delete', handler: memberController.remove, access: 'admin' },

  { method: 'GET', path: '/admin/comments', handler: commentController.list, access: 'admin' },
  { method: 'POST', path: '/admin/comments/:id/edit', handler: commentController.edit, access: 'admin' },
  { method: 'POST', path: '/admin/comments/:id/verify', handler: commentController.verify, access: 'admin' },
  { method: 'POST', path: '/admin/comments/:id/delete', handler: commentController.remove, access: 'admin' },
  { method: 'POST', path: '/admin/posts/:id/edit', handler: commentController.editPost, access: 'admin' },
  { method: 'POST', path: '/admin/posts/:id/attachments/:attachmentId/delete', handler: commentController.removePostAttachment, access: 'admin' },

  { method: 'GET', path: '/admin/reports', handler: reportController.list, access: 'admin' },
  { method: 'POST', path: '/admin/reports/:id/close', handler: reportController.close, access: 'admin' },
  { method: 'POST', path: '/admin/reports/:id/delete', handler: reportController.remove, access: 'admin' },
];
