import "dotenv/config";
import express from "express";
import cors from "cors";
import emailRouter from "./router/email.router.js";
import videoRouter from "./router/video.router.js";

const app = express();

// CORS: allow the configured frontend origin, plus the www/non-www
// counterpart when that origin is varoonkumar.dev (both hostnames serve
// the same site, and visitors may land on either). Never a wildcard:
// an unset FRONT_END_URL allows no cross-origin browser access.
function allowedOrigins() {
  const configured = process.env.FRONT_END_URL?.trim();
  if (!configured) return [];
  const origins = new Set([configured.replace(/\/$/, "")]);
  try {
    const url = new URL(configured);
    if (url.hostname === "varoonkumar.dev") {
      origins.add("https://www.varoonkumar.dev");
    } else if (url.hostname === "www.varoonkumar.dev") {
      origins.add("https://varoonkumar.dev");
    }
  } catch {
    // Malformed FRONT_END_URL: fall back to the raw value only, which
    // simply will not match any real Origin header.
  }
  return [...origins];
}

const corsOptions = {
  origin: allowedOrigins(),
  methods: ["POST", "GET"],
  optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));
// Behind Vercel's proxy, req.ip must come from X-Forwarded-For or every
// visitor shares one rate-limit bucket. Trust a single proxy hop.
app.set("trust proxy", 1);
// Contact payloads are small (message capped at 5000 chars); reject
// anything larger before it reaches a route handler.
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  return res.send("I'm running");
});

// Liveness probe: no internals, safe to expose.
app.get("/health", (req, res) => {
  return res.status(200).json({ status: "ok" });
});

app.use("/api", emailRouter);
app.use("/api", videoRouter);

// Unknown routes get the same JSON error shape as the API routes.
app.use((req, res) => {
  return res.status(404).json({ message: "Not found" });
});

// Body-parser failures get the same JSON error shape as the routes,
// with no parser internals leaked to the client.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body too large" });
  }
  if (err instanceof SyntaxError) {
    return res.status(400).json({ message: "Invalid JSON" });
  }
  console.error("Unhandled error:", err?.name || "UnknownError");
  return res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`App is running at PORT:${PORT}`);
});
