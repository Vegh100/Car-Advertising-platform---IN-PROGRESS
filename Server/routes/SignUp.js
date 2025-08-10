import { Router as createRouter } from 'express';
import express from 'express';
import { handleUserSignUp } from '../controllers/signUp.js';

const router = createRouter();

console.log('signUp router loaded');

router.post('/', express.json(), handleUserSignUp);

export default router;
