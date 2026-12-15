// Simple in-memory per-IP rate limiter (no extra dependency).
//
// Limitation: state lives in this process only, so on serverless or
// multi-instance deployments each instance counts separately and the
// effective limit is higher. Good enough to stop casual contact-form
// spam; move to a shared store (e.g. Redis/Upstash) if abuse appears.
export default function rateLimit({ windowMs, max }) {
  const hits = new Map(); // ip -> array of request timestamps

  // Periodically drop expired entries so the map cannot grow unbounded.
  const cleanup = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [ip, timestamps] of hits) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) hits.delete(ip);
      else hits.set(ip, fresh);
    }
  }, windowMs);
  cleanup.unref?.();

  return (req, res, next) => {
    const now = Date.now();
    const cutoff = now - windowMs;
    const timestamps = (hits.get(req.ip) || []).filter((t) => t > cutoff);

    if (timestamps.length >= max) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((timestamps[0] + windowMs - now) / 1000)
      );
      res.set("Retry-After", String(retryAfterSeconds));
      return res
        .status(429)
        .json({ message: "Too many messages. Please try again later." });
    }

    timestamps.push(now);
    hits.set(req.ip, timestamps);
    return next();
  };
}
