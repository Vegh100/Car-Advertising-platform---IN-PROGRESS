import { Router as createRouter } from "express";
import { handleDashoard } from "../controllers/user/dashboard.js";
import requireAuth from "../middleware/requireAuth.js";
import upload from "../middleware/uploads.js";
import { handleAddCar, handleGetCars, handleDeleteCar } from "../controllers/user/addCar.js";

const router = createRouter();

console.log("user router loaded");

router.get("/", requireAuth, handleDashoard);
router.post("/addcar", requireAuth, upload.single("poster"), handleAddCar);
router.get("/list", requireAuth, handleGetCars);
router.delete("/delete/:id", requireAuth, handleDeleteCar);

export default router;
