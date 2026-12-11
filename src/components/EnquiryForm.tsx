"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { INDIAN_MOBILE_ERROR, normalizeIndianMobile } from "@/lib/phone";

interface EnquiryFormProps {
  defaultProduct?: string;
  sourcePage?: string;
  productOptions?: string[];
  compact?: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Keep only digits a user would type for an Indian mobile (drops +91 / 0 prefixes). */
function cleanPhoneInput(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0091")) digits = digits.slice(4);
  else if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

export function EnquiryForm({
  defaultProduct = "",
  sourcePage = "/",
  productOptions = [
    "CO2 Fire Extinguishers",
    "ABC / Dry Powder Fire Extinguishers",
    "Foam Fire Extinguishers",
    "Water-Mist Fire Suppression Equipment",
  ],
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [productOrService, setProductOrService] = useState(defaultProduct);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // A preselected product from a link must appear in the list, or the select shows blank.
  const options =
    defaultProduct && !productOptions.includes(defaultProduct) ? [defaultProduct, ...productOptions] : productOptions;
  const phoneValid = normalizeIndianMobile(phone) !== null;
  const showPhoneError = phoneTouched && phone.length > 0 && !phoneValid;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!phoneValid) {
      setPhoneTouched(true);
      setError(INDIAN_MOBILE_ERROR);
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Please describe your requirement (at least 8 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          phone,
          email: email.trim(),
          location,
          productOrService,
          quantity,
          message,
          website,
          sourcePage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please check your details.");
        return;
      }
      setSubmittedId(data.enquiryId || "recorded");
      setName("");
      setCompany("");
      setPhone("");
      setPhoneTouched(false);
      setEmail("");
      setLocation("");
      setQuantity("");
      setMessage("");
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div role="status" className="bg-[#17283B] border border-[#2C445F] rounded-sm p-6 sm:p-8 text-white">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#F36B32] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="font-display text-xl font-semibold">Thank you, we have your request</h3>
            <p className="text-sm text-[#C8D4E2] leading-relaxed">
              Our team will contact you on your mobile or WhatsApp shortly. Your reference is{" "}
              <span className="font-mono text-white">{submittedId}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedId(null)}
              className="mt-2 inline-flex items-center min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
            >
              Send another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101C2C] placeholder:text-[#64748B] focus:border-[#F36B32] focus:outline-none";
  const labelClass = "block text-xs font-semibold text-[#17283B] mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-sm border border-[#D93636]/40 bg-[#D93636]/10 px-4 py-3 text-sm text-[#991B1B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D93636]" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enq-name" className={labelClass}>
            Name <span className="text-[#D93636]">*</span>
          </label>
          <input
            id="enq-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-company" className={labelClass}>
            Company / Organization
          </label>
          <input
            id="enq-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Business, society or building name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className={labelClass}>
            Mobile number <span className="text-[#D93636]">*</span>
          </label>
          <div
            className={`flex rounded-sm border bg-white focus-within:border-[#F36B32] ${
              showPhoneError ? "border-[#D93636]" : "border-[#CBD5E1]"
            }`}
          >
            <span className="inline-flex items-center border-r border-[#E2E8F0] bg-[#F7F9FB] px-3 text-sm font-medium text-[#17283B] select-none">
              +91
            </span>
            <input
              id="enq-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              required
              value={phone}
              onChange={(e) => setPhone(cleanPhoneInput(e.target.value))}
              onBlur={() => setPhoneTouched(true)}
              placeholder="98XXXXXXXX"
              aria-invalid={showPhoneError}
              aria-describedby="enq-phone-hint"
              className="w-full min-w-0 rounded-sm bg-transparent px-3.5 py-2.5 text-sm text-[#101C2C] placeholder:text-[#64748B] focus:outline-none"
            />
          </div>
          <p id="enq-phone-hint" className={`mt-1 text-xs ${showPhoneError ? "text-[#B91C1C]" : "text-[#64748B]"}`}>
            {showPhoneError ? INDIAN_MOBILE_ERROR : "Indian mobile. We reply on WhatsApp."}
          </p>
        </div>

        <div>
          <label htmlFor="enq-email" className={labelClass}>
            Email <span className="text-[#D93636]">*</span>
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-location" className={labelClass}>
            Location / City
          </label>
          <input
            id="enq-location"
            name="location"
            type="text"
            maxLength={160}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. West Delhi, Gurugram, Noida"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-quantity" className={labelClass}>
            Size or quantity
          </label>
          <input
            id="enq-quantity"
            name="quantity"
            type="text"
            maxLength={100}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 4 floors, 20,000 sq ft, 12 units"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-product" className={labelClass}>
          Service or product
        </label>
        <select
          id="enq-product"
          name="productOrService"
          value={productOrService}
          onChange={(e) => setProductOrService(e.target.value)}
          className={inputClass}
        >
          <option value="">Select a service or product...</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enq-message" className={labelClass}>
          Requirement details <span className="text-[#D93636]">*</span>
        </label>
        <textarea
          id="enq-message"
          name="message"
          required
          maxLength={4000}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type of building, what you need (new installation, AMC, NOC, refilling...) and any timeline"
          className={inputClass}
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enq-website">Website</label>
        <input
          id="enq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 rounded-sm transition-colors"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        <span>{submitting ? "Sending..." : "Request a quote"}</span>
      </button>
    </form>
  );
}
