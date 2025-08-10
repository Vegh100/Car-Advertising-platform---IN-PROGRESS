import { Router as createRouter } from "express";
import { handleDashoard } from "../controllers/company/dashboard.js";
import requireAuth from "../middleware/requireAuth.js";
import { handleNewMessage } from "../controllers/company/newMessage.js";
import express from "express";

const router = createRouter();

console.log("company router loaded");

router.get("/", requireAuth, handleDashoard);
router.post("/:carId", express.json(), requireAuth, handleNewMessage);

export default router;
