"use client";

import { FormEvent, useState } from "react";

export default function StrategicInquirySection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      setStatus("sending");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="strategic-inquiry" className="section bg-white relative">
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-8 text-center break-words">Let&apos;s Chat</h2>
          <p className="text-base sm:text-lg text-charcoal/80 mb-8 text-center break-words">
            Ready to explore how strategic connections can accelerate your venture? Let&apos;s start a conversation.
          </p>
          <div className="text-center mb-8 space-y-2">
            <p className="text-charcoal/80">
              <a href="mailto:pamela@pamelacytron.com" className="text-lilac hover:text-lavender transition-colors font-semibold">
                pamela@pamelacytron.com
              </a>
            </p>
            <p className="text-charcoal/80">
              <a href="tel:+12122874097" className="text-charcoal/80 hover:text-lilac transition-colors">
                212.287.4097
              </a>
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-semibold mb-2 text-charcoal">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                className="form-input"
                placeholder="Your first name"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-semibold mb-2 text-charcoal">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                className="form-input"
                placeholder="Your last name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-charcoal">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="form-input"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-semibold mb-2 text-charcoal">
                Company / Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                className="form-input"
                placeholder="Your company or organization"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2 text-charcoal">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                className="form-textarea"
                placeholder="Tell us about your strategic inquiry..."
              />
            </div>
            <div className="text-center">
              <button type="submit" className="btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "SENDING..." : "SEND"}
              </button>
              {status === "success" && <p className="mt-3 text-sm text-emerald-600">Thanks! We will be in touch shortly.</p>}
              {status === "error" && (
                <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again or email us directly.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
