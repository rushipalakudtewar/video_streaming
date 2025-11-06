import express from "express";
import multer from "multer";
import {
  uploadVideo,
  getAllVideos,
  streamVideo,
  deleteVideo,
} from "../controllers/video.controller.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/upload", upload.single("video"), uploadVideo);
router.get("/all", getAllVideos);
router.get("/stream/:filename", streamVideo);
router.delete("/:id", deleteVideo);

export default router;
