const ALLOWED_TYPES = new Set(["reels", "videos", "motion"]);

export default async function GetVideo(type, folderId) {
  if (!ALLOWED_TYPES.has(type) || typeof folderId !== "string" || !folderId) {
    throw new Error("Invalid video request");
  }
  const API_KEY = process.env.DRIVE_API_KEY;

  const URL = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&fields=files(id,name,thumbnailLink,webViewLink)&key=${API_KEY}`;

  const response = await fetch(URL);
  const json = await response.json().catch(() => null);

  if (!response.ok) {
    // Generic message only: upstream error details (and the request URL,
    // which carries the API key) must never reach logs or clients.
    throw new Error(`Failed to fetch ${type}`);
  }
  return (json?.files || []).map((file) => ({
    id: { videoId: file.id },
    snippet: { title: file.name },
    type,
  }));
}
