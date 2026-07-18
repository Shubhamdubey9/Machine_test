import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createUserValidation,
  distanceValidation,
  listingValidation,
} from "../middleware/validators.js";
import {
  createUser,
  changeUsersStatus,
  getDistance,
  getUserListing,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUserValidation, createUser);
router.patch("/toggle-status", protect, changeUsersStatus);
router.post("/distance", protect, distanceValidation, getDistance);
router.get("/listing", protect, listingValidation, getUserListing);

export default router;
