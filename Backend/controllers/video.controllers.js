import GetVideo from "../services/video.services.js";

const VIDEO_FOLDERS = {
  reels: "1VKSN1uxb7uEQvL6v8UpWGe5XBSLx_GXR",
  videos: "15PO_yoYUhxM2kUA0unl5xR0kk5HBWQdC",
  motion: "1fe7cOMJQTvPbRILcd1RcGqYxXGZWplT5",
};

const VIDEO_TYPES = Object.keys(VIDEO_FOLDERS);

export const handleGetVideo = async (req, res) => {
  // Optional ?type=reels|videos|motion narrows the fetch to one
  // category; anything else is rejected rather than passed upstream.
  // Response shape stays { reels, videos, motion } either way.
  const { type } = req.query;
  if (type !== undefined && !VIDEO_TYPES.includes(type)) {
    return res.status(400).json({ message: "Invalid video type" });
  }
  const requested = type ? [type] : VIDEO_TYPES;
  try {
    const results = await Promise.all(
      requested.map((category) => GetVideo(category, VIDEO_FOLDERS[category]))
    );
    const payload = { reels: [], videos: [], motion: [] };
    requested.forEach((category, index) => {
      payload[category] = results[index];
    });
    return res.status(200).json(payload);
  } catch (error) {
    console.error("Error fetching videos:", error?.name || "UnknownError");
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
