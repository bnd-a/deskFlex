import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as bookingController from "../controllers/booking.controller";

const router: express.Router = express.Router();

router.use(authMiddleware);

router.get("/", bookingController.getAll);
router.get("/:id", bookingController.getById);
router.post("/", bookingController.create);
router.put("/:id", bookingController.update);
router.patch("/:id", bookingController.patch);
router.delete("/:id", bookingController.remove)

export default router