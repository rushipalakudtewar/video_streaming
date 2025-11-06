import fs from "fs";
import path from "path";
import Video from "../models/video.model.js";

const __dirname = path.resolve();

// 🟢 Upload video
export const uploadVideo = async (req, res) => {
  try {
    // console.log("req",req);
    if (!req.file) return res.status(400).json({ message: "No video uploaded" });
    // console.log("reqfile",req.file);
    const video = new Video({
      filename: req.file.filename,
      fileUrl: `/uploads/${req.file.filename}`,
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    await video.save();
    console.log("✅ Video saved:", video);
    res.status(201).json({ message: "Video uploaded successfully", video });
  } catch (err) {
    console.error("❌ Upload Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// 🟢 Get all videos
export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find();
    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 Stream video
export const streamVideo = (req, res) => {
  const { filename } = req.params;
  const videoPath = path.join(__dirname, "uploads", filename);

  if (!fs.existsSync(videoPath)) return res.status(404).send("Video not found");

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    const chunksize = end - start + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": "video/mp4",
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
};

// 🟢 Delete video
export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    const filePath = path.join(__dirname, video.filepath);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await video.deleteOne();
    res.json({ message: "Video deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
