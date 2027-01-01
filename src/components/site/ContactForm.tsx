"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm({ submitLabel = "Send enquiry" }: { submitLabel?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Your enquiry could not be sent.");
      setState("sent");
      setMessage("Thank you. Your enquiry has been received and we will reply to the email address provided.");
      event.currentTarget.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? `${error.message} Please call or WhatsApp ${site.phoneDisplay} instead.` : `Please call or WhatsApp ${site.phoneDisplay} instead.`);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label>Work email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label>Company<input name="company" autoComplete="organization" maxLength={120} /></label>
      <label>Service needed
        <select name="service" defaultValue="Web development">
          <option>Web development</option><option>E-commerce website</option><option>Custom software</option>
          <option>AI and business automation</option><option>AI chatbot development</option><option>AI agent development</option>
          <option>Answer engine optimisation (AEO/GEO)</option><option>SEO</option>
          <option>Discovery and scoping</option><option>Maintenance and support</option><option>Other</option>
        </select>
      </label>
      <label className="wide">Project details<textarea name="message" required rows={7} maxLength={4000} placeholder="What are you trying to achieve, and when do you need it?" /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent wide"><input name="consent" type="checkbox" required /> I agree that CoreTechSolution Ltd may use these details to reply to my enquiry.</label>
      <button className="button wide" disabled={state === "sending"}>{state === "sending" ? "Sending..." : submitLabel}</button>
      {message && <p className={`form-message ${state}`} role="status">{message}</p>}
    </form>
  );
}
