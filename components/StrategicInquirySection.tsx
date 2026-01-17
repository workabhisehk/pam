"use client";

import { FormEvent } from "react";

export default function StrategicInquirySection() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Frontend-only: Form submission handling will be implemented later
    alert("Thank you for your inquiry. We will be in touch shortly.");
  };

  return (
    <section id="strategic-inquiry" className="section bg-white relative">
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 text-center break-words">Let&apos;s Chat</h2>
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
              <button type="submit" className="btn-primary">
                SEND
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
