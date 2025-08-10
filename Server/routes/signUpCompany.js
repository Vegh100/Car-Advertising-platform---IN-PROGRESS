import { Router as createRouter } from "express";
import express from "express";
import { handleCompanySignUp } from "../controllers/signUpCompany.js";

const router = createRouter();

console.log("signUpCompany router loaded");

router.post("/", express.json(), handleCompanySignUp);

export default router;
