"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { siteConfig } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type FormState = {
  name: string;
  email: string;
  phone: string;
  travelDate: string;
  groupSize: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  travelDate: "",
  groupSize: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
      return "Please complete name, email, phone, and travel request.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return "Please enter a valid email address.";
    }

    if (!/^[+0-9 ()-]{7,20}$/.test(form.phone)) {
      return "Please enter a valid phone or WhatsApp number.";
    }

    return "";
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      setStatus("idle");
      return;
    }

    setStatus("loading");

    const message = [
      "Hi Eagle Tour, I want to request a Lombok travel quote.",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Travel date: ${form.travelDate || "Flexible"}`,
      `Group size: ${form.groupSize || "Not decided"}`,
      `Request: ${form.message}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(siteConfig.whatsappNumber, message), "_blank", "noopener");
    setStatus("success");
    setForm(initialState);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 shadow-soft md:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy">
          Full name
          <input
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
            autoComplete="name"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
            autoComplete="email"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          WhatsApp number
          <input
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
            autoComplete="tel"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Travel date
          <input
            type="date"
            value={form.travelDate}
            onChange={(event) => updateField("travelDate", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
          />
        </label>
        <label className="block text-sm font-semibold text-navy sm:col-span-2">
          Group size
          <input
            value={form.groupSize}
            onChange={(event) => updateField("groupSize", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
            placeholder="Example: 2 adults, 1 child"
          />
        </label>
        <label className="block text-sm font-semibold text-navy sm:col-span-2">
          Travel request
          <textarea
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            className="mt-2 min-h-32 w-full rounded-xl border border-slate-200 px-4 py-3 text-base text-navy outline-none transition focus:border-trust focus:ring-4 focus:ring-blue-100"
            placeholder="Tell us your preferred package, hotel area, budget, or travel style."
            required
          />
        </label>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
      {status === "success" ? (
        <p className="mt-4 text-sm font-semibold text-success">
          Your inquiry is ready in WhatsApp. Send it there to reach our booking desk.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-trust px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:scale-[1.02] hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        {status === "loading" ? "Preparing WhatsApp..." : "Send Inquiry"}
      </button>
    </form>
  );
}
