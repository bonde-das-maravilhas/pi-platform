import * as pageController from '../controllers/page-controller.js';
import * as authController from '../controllers/site-auth-controller.js';
import * as commentController from '../controllers/comment-controller.js';
import * as postController from '../controllers/post-controller.js';

export const pageRoutes = [
  { method: 'GET', path: '/', handler: pageController.home, optionalAuth: true },
  { method: 'GET', path: '/map', handler: pageController.map, optionalAuth: true },
  { method: 'GET', path: '/perfil', handler: pageController.profile, access: 'authenticated' },
  { method: 'POST', path: '/perfil/sobre', handler: pageController.updateProfile, access: 'authenticated' },
  { method: 'GET', path: '/perfil/posts', handler: pageController.profilePosts, access: 'authenticated' },
  { method: 'GET', path: '/perfil/rotas', handler: pageController.profileRoutes, access: 'authenticated' },
  { method: 'POST', path: '/perfil/rotas/:id/remover', handler: pageController.removeSavedRoute, access: 'authenticated' },
  { method: 'GET', path: '/perfil/:id', handler: pageController.publicProfile, optionalAuth: true },
  { method: 'GET', path: '/perfil/:id/posts', handler: pageController.publicProfilePosts, optionalAuth: true },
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
  { method: 'GET', path: '/community', handler: pageController.community, optionalAuth: true },
  { method: 'GET', path: '/comentarios', handler: commentController.show, optionalAuth: true },
  { method: 'POST', path: '/comentarios', handler: commentController.create, access: 'authenticated' },
  { method: 'POST', path: '/posts', handler: postController.create, access: 'authenticated' },
  { method: 'POST', path: '/posts/:id/reaction', handler: postController.react, access: 'authenticated' },
  { method: 'GET', path: '/alerts', handler: pageController.alerts },
];
