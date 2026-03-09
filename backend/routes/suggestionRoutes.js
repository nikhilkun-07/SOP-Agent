// routes/suggestionRoutes.js
import express from "express";
import {
  getSuggestedQuestions,
  getSOPStats,
} from "../controllers/suggestionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/questions", protect, getSuggestedQuestions);
router.get("/stats", protect, getSOPStats);

export default router;
