"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";

type FormStatus = "idle" | "submitting" | "success" | "error";

function LaserInput({
  label,
  id,
  type = "text",
  required = false,
  placeholder,
  name,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  placeholder: string;
  name: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="text-sm font-[family-name:var(--font-body)] text-warm-white/60 mb-2 block ml-1"
      >
        {label}
      </label>
      <div className={`rounded-[18px] border px-4 py-1 transition-all duration-300 ${focused ? "border-primary-gold/60 bg-deep-black/60 shadow-[0_0_0_1px_rgba(194,163,107,0.45)]" : "border-surface-border/70 bg-deep-black/50"}`}>
        <input
          type={type}
          id={id}
          name={name}
          required={required}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-none rounded-lg p-4 text-warm-white text-[0.9375rem] placeholder:text-warm-white/20 focus:outline-none"
        />
      </div>
    </div>
  );
}

export default function ContactForm() {
  const [selectFocused, setSelectFocused] = useState(false);
  const [textareaFocused, setTextareaFocused] = useState(false);

  return (
    <div className="glass-panel-strong rounded-2xl p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-primary-gold/10 relative overflow-hidden group">
      {/* Ambient glow */}
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-primary-gold/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-primary-gold/[0.02] rounded-full blur-[80px] pointer-events-none" />

      <form
        name="contact"
        method="POST"
        action="/thank-you"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        data-netlify-recaptcha="true"
        className="relative z-10 flex flex-col gap-6 w-full"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="hidden">
          <label>
            Don't fill this out: <input name="bot-field" />
          </label>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <LaserInput
            label="Full Name"
            id="name"
            name="name"
            required
            placeholder="Jane Doe"
          />
          <LaserInput
            label="Phone Number"
            id="phone"
            name="phone"
            type="tel"
            placeholder="- (708) - 263 - 7386"
          />
        </div>

        <LaserInput
          label="Email Address"
          id="email"
          name="email"
          type="email"
          required
          placeholder="jane@example.com"
        />

        <div className="relative">
          <label
            htmlFor="service"
            className="text-sm font-[family-name:var(--font-body)] text-warm-white/60 mb-2 block ml-1"
          >
            How can we help?
          </label>
          <div className={`rounded-[18px] border px-4 py-1 transition-all duration-300 ${selectFocused ? "border-primary-gold/60 bg-deep-black/60 shadow-[0_0_0_1px_rgba(194,163,107,0.45)]" : "border-surface-border/70 bg-deep-black/50"}`}>
            <select
              id="service"
              name="service"
              required
              onFocus={() => setSelectFocused(true)}
              onBlur={() => setSelectFocused(false)}
              className="w-full bg-transparent border-none rounded-lg p-4 text-warm-white text-[0.9375rem] focus:outline-none appearance-none pr-12"
              defaultValue=""
            >
              <option value="" disabled>Select a service area</option>
              <option value="sourcing">Sourcing / Finds</option>
              <option value="ventures">Ventures / Buying</option>
              <option value="benefits">Benefits Consulting</option>
              <option value="handyman">Handyman Services</option>
              <option value="other">Other Inquiry</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-5 pointer-events-none text-primary-gold/50 z-20">
              <svg width="12" height="7" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        <div className="relative">
          <label
            htmlFor="message"
            className="text-sm font-[family-name:var(--font-body)] text-warm-white/60 mb-2 block ml-1"
          >
            Message
          </label>
          <div className={`rounded-[18px] border px-4 py-1 transition-all duration-300 ${textareaFocused ? "border-primary-gold/60 bg-deep-black/60 shadow-[0_0_0_1px_rgba(194,163,107,0.45)]" : "border-surface-border/70 bg-deep-black/50"}`}>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              onFocus={() => setTextareaFocused(true)}
              onBlur={() => setTextareaFocused(false)}
              className="w-full bg-transparent border-none rounded-lg p-4 text-warm-white text-[0.9375rem] placeholder:text-warm-white/20 focus:outline-none resize-y min-h-[120px]"
              placeholder="Tell us what you're looking for..."
            />
          </div>
        </div>

        <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div data-netlify-recaptcha="true"></div>
          <Button type="submit" size="large" className="w-full sm:w-auto">
            Send Message
          </Button>
        </div>
      </form>
    </div>
  );
}
