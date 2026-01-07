import express from 'express';
import { checkAuth, checkAdmin } from '../middlewares/authMiddleware.js';
import * as authController from '../controllers/authController.js';
import * as pageController from '../controllers/pageController.js';

const router = express.Router();

// Aplica checkAuth em todas as rotas abaixo dele, ou individualmente.
// Como queremos user disponível na Home, usamos na rota:

// --- Rotas de Páginas (GET) ---
router.get('/', checkAuth, pageController.renderHome);
router.get('/login', pageController.renderLogin);
router.get('/admin/users', checkAuth, checkAdmin, pageController.renderAdminUsers);

// --- Rotas de Ação (POST/GET Auth) ---
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

export default router;