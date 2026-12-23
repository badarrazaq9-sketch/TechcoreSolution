"use client";
import { useState } from "react";
import { site } from "@/lib/site";

type Kind = "complaint" | "refund";

export default function SubmissionForm({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const isComplaint = kind === "complaint";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = new FormData(event.currentTarget);
    const payload = { ...Object.fromEntries(form.entries()), type: kind };
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Your message could not be sent.");
      setState("sent");
      setMessage(
        isComplaint
          ? "Thank you. Your complaint has been received. We aim to acknowledge complaints within 2 business days."
          : "Thank you. Your refund request has been received. We aim to acknowledge refund requests within 2 business days."
      );
      event.currentTarget.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? `${error.message} Please call or WhatsApp ${site.phoneDisplay} instead.` : `Please call or WhatsApp ${site.phoneDisplay} instead.`);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label>Brand
        <select name="brand" defaultValue="CoreTechSolution">
          <option>CoreTechSolution</option><option>DezignLoop</option>
          <option>TechCore Studio</option><option>Other</option>
        </select>
      </label>
      <label>{isComplaint ? "Project or invoice reference (if any)" : "Invoice number"}
        <input name="reference" required={!isComplaint} maxLength={120} />
      </label>
      {!isComplaint && (
        <>
          <label>Payment date<input name="paymentDate" type="date" /></label>
          <label>Amount and currency<input name="amount" maxLength={60} placeholder="For example 500 USD" /></label>
        </>
      )}
      <label className="wide">{isComplaint ? "Your complaint" : "Reason for your refund request"}
        <textarea name="message" required rows={7} maxLength={4000}
          placeholder={isComplaint ? "Please tell us what happened and what outcome you are looking for." : "Please tell us why you are requesting a refund."} />
      </label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent wide"><input name="consent" type="checkbox" required /> I agree that CoreTechSolution Ltd may use these details to handle my {isComplaint ? "complaint" : "refund request"}.</label>
      <button className="button wide" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : isComplaint ? "Send complaint" : "Send refund request"}
      </button>
      {message && <p className={`form-message ${state}`} role="status">{message}</p>}
    </form>
  );
}
