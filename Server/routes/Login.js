import { Router as createRouter } from 'express';
import express from 'express';
import { handleUserLogin, handleUserLogout } from '../controllers/login.js';

const router = createRouter();
console.log('Login router loaded');

router.post('/login', express.json(), handleUserLogin);
router.post('/logout', handleUserLogout);

export default router;
