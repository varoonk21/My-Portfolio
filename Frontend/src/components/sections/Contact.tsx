import React, { useState } from "react";
import EmailSuccess from "../cards/EmailSuccess";
import User from "../../data/user.json";

interface ErrorInterface {
  nameError: string;
  emailError: string;
  messageError: string;
}

// Mirrors the server-side limits in Backend/controllers/email.controllers.js
const LIMITS = { name: 100, email: 254, message: 5000 };

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  // Honeypot: hidden from people, filled by bots; server drops those.
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<ErrorInterface>({
    nameError: "",
    emailError: "",
    messageError: "",
  });
  const [submitError, setSubmitError] = useState("");
  const [isSucess, setIsSucess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextError: ErrorInterface = { nameError: "", emailError: "", messageError: ""};
    if (!name.trim()) nextError.nameError = "This field is required";
    else if (name.trim().length > LIMITS.name)
      nextError.nameError = `Please keep your name under ${LIMITS.name} characters`;
    if (!email.trim()) nextError.emailError = "This field is required";
    else if (email.trim().length > LIMITS.email)
      nextError.emailError = "That email address is too long";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextError.emailError = "Please enter a valid email address";
    if (!message.trim()) nextError.messageError = "This field is required";
    else if (message.trim().length > LIMITS.message)
      nextError.messageError = `Please keep your message under ${LIMITS.message} characters`;
    setError(nextError);
    if (nextError.nameError || nextError.emailError || nextError.messageError) return;

    setSubmitError("");
    setIsSubmitting(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Too many messages. Please try again later."
            : data?.message || "Something went wrong. Please try again."
        );
      }
      setEmail("");
      setName("");
      setMessage("");
      setWebsite("");
      setIsSucess(true);
      setTimeout(() => setIsSucess(false), 12000);
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact"className="section-shell bg-white text-neutral-800">
      <div className="section-container">
      <p className="section-eyebrow">Contact</p>
      <h2 className="section-title mt-3">Get In Touch</h2>

      <div className="mt-12 grid items-start gap-12 md:grid-cols-[1fr_1.4fr] lg:gap-20">
        {/* Contact Informantion */}
        <div className="flex-1">
          <p className="section-subtitle">
            Ready to start your next project? I'd love to hear about your ideas and discuss how we can bring them to
            life.
          </p>

          {/* email */}
          <a
            href={`mailto:${User.contact.email}`}
            className="pressable pressable-lg group mt-2 flex min-h-14 items-center gap-4 rounded-[1rem] py-2 hover:translate-x-1"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] bg-neutral-900 text-white shadow-[var(--shadow-soft)]">
              <svg aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect width="20"height="16"x="2"y="4"rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </div>

            <div className="flex flex-col">
              <p className="text-[15px] font-semibold text-neutral-900">Email</p>
              <p className="text-[15px] text-neutral-700">{User.contact.email}</p>
            </div>
          </a>

          {/* Phone */}

          <a
            href={`tel:${User.contact.phone}`}
            className="pressable pressable-lg group mt-2 flex min-h-14 items-center gap-4 rounded-[1rem] py-2 hover:translate-x-1"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] bg-neutral-900 text-white shadow-[var(--shadow-soft)]">
              <svg aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>

            <div className="flex flex-col">
              <p className="text-[15px] font-semibold text-neutral-900">Phone</p>
              <p className="text-[15px] text-neutral-700">{User.contact.phone}</p>
            </div>
          </a>

          {/* Location */}

          <div className="mt-2 flex min-h-14 items-center gap-4 py-2">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] bg-neutral-900 text-white shadow-[var(--shadow-soft)]">
              <svg aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12"cy="10"r="3"></circle>
              </svg>
            </div>

            <div className="flex flex-col">
              <p className="text-[15px] font-semibold text-neutral-900">Location</p>
              <p className="text-[15px] text-neutral-700">{User.location}</p>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="cabinet text-lg font-semibold tracking-[-0.02em] text-neutral-900">Connect With Me</h3>
            <div className="mt-4 flex gap-3">
              <a
                href={User.social.github.url}
                rel="noopener noreferrer"
                aria-label="Visit Varoon Kumar's GitHub profile"
                target="_blank"
                className="icon-btn bg-white text-neutral-800 shadow-[var(--shadow-soft)] ring-1 ring-black/[0.06] hover:bg-neutral-900 hover:text-white"
              >
                {/* github */}
                <svg aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>

              <a
                href={User.social.linkedin}
                rel="noopener noreferrer"
                aria-label="Visit Varoon Kumar's LinkedIn profile"
                target="_blank"
                className="icon-btn bg-white text-neutral-800 shadow-[var(--shadow-soft)] ring-1 ring-black/[0.06] hover:bg-neutral-900 hover:text-white"
              >
                <svg aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4"height="12"x="2"y="9"></rect>
                  <circle cx="4"cy="4"r="2"></circle>
                </svg>
              </a>

              <a
                href={User.contact.whatsapp}
                rel="noopener noreferrer"
                aria-label="Text Varoon Kumar on WhatsApp"
                target="_blank"
                className="icon-btn bg-white text-neutral-800 shadow-[var(--shadow-soft)] ring-1 ring-black/[0.06] hover:bg-neutral-900 hover:text-white"
              >
                <svg aria-hidden="true"xmlns="http://www.w3.org/2000/svg"viewBox="0 0 24 24"className="h-5 w-5"fill="currentColor">
                  <path d="M12.04 2C6.55 2 2.1 6.46 2.1 11.95c0 1.98.52 3.84 1.51 5.48L2 22l4.71-1.55a9.9 9.9 0 0 0 5.33 1.55h.01c5.49 0 9.95-4.46 9.95-9.95C22 6.46 17.54 2 12.04 2zm5.79 14.38c-.24.67-1.41 1.29-1.95 1.35-.5.06-1.12.08-1.8-.14-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.93-4.36-.13-.18-1.17-1.55-1.17-2.96s.74-2.1 1-2.39c.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.17.01.4-.06.63.48.24.58.82 2 .89 2.14.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.3.36-.43.48-.14.14-.28.29-.12.57.17.29.73 1.2 1.56 1.95 1.07.95 1.97 1.25 2.26 1.39.28.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.29.38-.24.64-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.7-.17 1.37z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <form onSubmit={(e) => formSubmit(e)} noValidate className="card-surface relative flex w-full flex-col p-6 sm:p-8">
          <h3 className="card-title mb-7 text-2xl">
            Send Me a Message
          </h3>
          {isSucess && (
            <div className="mb-6">
              <EmailSuccess />
            </div>
          )}

          <div className="flex w-full flex-col gap-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-neutral-700"
              >
                Name
              </label>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error.nameError) setError((prev) => ({ ...prev, nameError: ""}));
                }}
                id="name"
                maxLength={LIMITS.name}
                autoComplete="name"
                aria-invalid={Boolean(error.nameError)}
                aria-describedby={error.nameError ? "name-error" : undefined}
                className={`field min-h-14 ${error.nameError ? "border-red-600" : ""}`}
                placeholder="Enter your full name"
              />
              {error.nameError && (
                <p id="name-error"role="alert"className="mt-2 text-sm font-medium text-red-700">{error.nameError}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-neutral-700"
              >
                Email
              </label>
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error.emailError) setError((prev) => ({ ...prev, emailError: ""}));
                }}
                id="email"
                maxLength={LIMITS.email}
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(error.emailError)}
                aria-describedby={error.emailError ? "email-error" : undefined}
                className={`field min-h-14 ${error.emailError ? "border-red-600" : ""}`}
                placeholder="Enter your email"
              />
              {error.emailError && (
                <p id="email-error"role="alert"className="mt-2 text-sm font-medium text-red-700">{error.emailError}</p>
              )}
            </div>

            {/* Project / Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-neutral-700"
              >
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error.messageError) setError((prev) => ({ ...prev, messageError: ""}));
                }}
                id="message"
                maxLength={LIMITS.message}
                aria-invalid={Boolean(error.messageError)}
                aria-describedby={error.messageError ? "message-error" : undefined}
                className={`field h-32 resize-none ${error.messageError ? "border-red-600" : ""}`}
                placeholder="Hey Varoon, I'd like to discuss a project..."
              ></textarea>
              {error.messageError && (
                <p id="message-error"role="alert"className="mt-2 text-sm font-medium text-red-700">{error.messageError}</p>
              )}
            </div>

            {/* Honeypot: off-screen, skipped by keyboard and screen
                readers; only bots fill it, and the server drops those. */}
            <div aria-hidden="true"className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {submitError && (
              <p role="alert"className="text-sm font-medium text-red-700">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary group min-h-14 w-full text-base disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {/* Send Icon */}
              <svg aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="ml-1 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}
