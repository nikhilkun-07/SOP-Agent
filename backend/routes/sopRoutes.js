import express from "express";
import {
  uploadSOP,
  listSOPs,
  deleteSOP,
} from "../controllers/sopController.js";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/upload", protect, admin, upload.single("file"), uploadSOP);
router.get("/list", protect, admin, listSOPs);
router.delete("/delete/:name", protect, admin, deleteSOP);

export default router;
