import { Router as createRouter } from "express";
import requireAuthAdmin from "../middleware/requireAuthAdmin.js";
import { validateCar, unValidateCar } from "../controllers/admin/validateCar.js";

const router = createRouter();
console.log("Admin router loaded");

router.post("/validateCar/:id", requireAuthAdmin, validateCar);
router.post("/unValidateCar/:id", requireAuthAdmin, unValidateCar);

export default router;
