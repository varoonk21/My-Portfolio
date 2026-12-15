import { sendEmail, isValidEmail } from "../services/email.service.js";

const LIMITS = { name: 100, email: 254, message: 5000, subject: 200 };
const ALLOWED_FIELDS = new Set(["name", "email", "message", "subject", "website"]);

const badRequest = (res, message) => res.status(400).json({ message });

export const handleSendEmail = async (req, res) => {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return badRequest(res, "Invalid request body");
  }

  // Honeypot: the hidden "website" field is only filled by bots.
  // Accept-and-drop with the normal success response so the bot
  // cannot tell it was filtered, and never attempt delivery.
  if (body.website) {
    return res.status(200).json({ message: "Thanks for messaging!" });
  }

  for (const field of Object.keys(body)) {
    if (!ALLOWED_FIELDS.has(field)) {
      return badRequest(res, `Unexpected field: ${field}`);
    }
  }

  const { name, email, message, subject } = body;

  for (const [field, value] of Object.entries({ name, email, message })) {
    if (typeof value !== "string" || !value.trim()) {
      return badRequest(res, "All three fields are required");
    }
    if (value.trim().length > LIMITS[field]) {
      return badRequest(res, `${field} is too long`);
    }
  }

  if (subject !== undefined) {
    if (typeof subject !== "string" || subject.trim().length > LIMITS.subject) {
      return badRequest(res, "subject is too long");
    }
  }

  if (!isValidEmail(email.trim())) {
    return badRequest(res, "Please enter a valid email");
  }

  try {
    await sendEmail(
      name.trim(),
      email.trim(),
      message.trim(),
      subject?.trim() || undefined
    );
    return res.status(200).json({ message: "Thanks for messaging!" });
  } catch (error) {
    // Log the error name only: messages/stacks can carry submission
    // data or provider details, and clients get a generic response.
    console.error("Error sending email:", error?.name || "UnknownError");
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
