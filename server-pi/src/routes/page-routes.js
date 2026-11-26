import * as pageController from '../controllers/page-controller.js';
import * as authController from '../controllers/site-auth-controller.js';

export const pageRoutes = [
  { method: 'GET', path: '/', handler: pageController.home },
  { method: 'GET', path: '/map', handler: pageController.map },
  { method: 'GET', path: '/perfil', handler: pageController.profile, optionalAuth: true },
  { method: 'GET', path: '/perfil/posts', handler: pageController.profilePosts, optionalAuth: true },
  { method: 'GET', path: '/perfil/rotas', handler: pageController.profileRoutes, optionalAuth: true },
  { method: 'GET', path: '/esqueceu', handler: pageController.forgotPassword },
  { method: 'GET', path: '/forgot-password', handler: pageController.forgotPassword },
  { method: 'GET', path: '/login', handler: authController.showLogin, optionalAuth: true },
  { method: 'POST', path: '/login', handler: authController.login, optionalAuth: true },
  { method: 'POST', path: '/logout', handler: authController.logout, access: 'authenticated' },
  { method: 'GET', path: '/register', handler: authController.showRegister, optionalAuth: true },
  { method: 'POST', path: '/register', handler: authController.register },
  { method: 'GET', path: '/Useful&Questions', handler: pageController.faq },
  { method: 'GET', path: '/Use&terms', handler: pageController.terms },
  { method: 'GET', path: '/policy&terms', handler: pageController.privacy },
  { method: 'GET', path: '/about&us', handler: pageController.about },
  { method: 'GET', path: '/community', handler: pageController.community },
  { method: 'GET', path: '/comentarios', handler: pageController.comments },
  { method: 'GET', path: '/alerts', handler: pageController.alerts },
];
