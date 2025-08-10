import { Router as createRouter } from 'express';
import express from 'express';
import { handleCompanyLogin, handleCompanyLogout } from '../controllers/loginCompany.js';

const router = createRouter();
console.log('LoginCompany router loaded');

router.post('/loginCompany', express.json(), handleCompanyLogin);
router.post('/logoutCompany', handleCompanyLogout);

export default router;
