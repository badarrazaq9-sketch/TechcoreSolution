"use client";
import { useState } from "react";
import {
  findQuestionnaireService,
  hearAboutOptions,
  questionnaireBrands,
  questionnaireServices,
} from "@/lib/questionnaire";
import { site } from "@/lib/site";

export default function QuestionnaireForm({ initialService }: { initialService: string }) {
  const [serviceSlug, setServiceSlug] = useState(initialService);
  const [hearAbout, setHearAbout] = useState<string>(hearAboutOptions[0]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const service = findQuestionnaireService(serviceSlug) || questionnaireServices[0];

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const answers: Record<string, string> = {};
    for (const question of service.questions) {
      answers[question.id] = String(form.get(`answer_${question.id}`) || "");
    }
    const payload = {
      service: service.slug,
      brand: String(form.get("brand") || "Not sure"),
      answers,
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      business: String(form.get("business") || ""),
      budget: String(form.get("budget") || ""),
      timeline: String(form.get("timeline") || ""),
      hearAbout,
      referralName: String(form.get("referralName") || ""),
      hearAboutOther: String(form.get("hearAboutOther") || ""),
      website: String(form.get("website") || ""),
      consent: form.get("consent") === "on",
    };
    try {
      const response = await fetch("/api/questionnaire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Your questionnaire could not be sent.");
      setState("sent");
      setMessage("Thank you. Your project questionnaire has been received and we will reply to the email address provided.");
      event.currentTarget.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? `${error.message} Please call or WhatsApp ${site.phoneDisplay} instead.` : `Please call or WhatsApp ${site.phoneDisplay} instead.`);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label className="wide">Which service do you need?
        <select name="service" value={serviceSlug} onChange={(event) => setServiceSlug(event.target.value)} required>
          {questionnaireServices.map((item) => (
            <option key={item.slug} value={item.slug}>{item.label}</option>
          ))}
        </select>
      </label>
      <label className="wide">Which brand would you like to work with?
        <select name="brand" defaultValue="Not sure" required>
          {questionnaireBrands.map((brand) => (
            <option key={brand} value={brand}>{brand === "Not sure" ? "Not sure — please advise" : brand}</option>
          ))}
        </select>
      </label>

      {service.questions.map((question) => (
        <label key={question.id} className="wide">
          {question.label}{question.required ? " *" : ""}
          {question.kind === "select" ? (
            <select name={`answer_${question.id}`} required={question.required} defaultValue="">
              <option value="" disabled>Please choose</option>
              {(question.options || []).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : question.kind === "textarea" ? (
            <textarea name={`answer_${question.id}`} required={question.required} rows={4} maxLength={2000} placeholder={question.placeholder} />
          ) : (
            <input name={`answer_${question.id}`} required={question.required} maxLength={500} placeholder={question.placeholder} />
          )}
        </label>
      ))}

      <label>Name *<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label>Work email *<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <label>Business name<input name="business" autoComplete="organization" maxLength={120} /></label>
      <label>Budget range<input name="budget" maxLength={80} placeholder="Your budget range, if known" /></label>
      <label>Timeline
        <select name="timeline" defaultValue="">
          <option value="">Not sure yet</option>
          <option>As soon as possible</option>
          <option>Within 2–4 weeks</option>
          <option>Within 1–3 months</option>
          <option>Planning ahead</option>
        </select>
      </label>
      <label className="wide">How did you hear about us?
        <select name="hearAbout" value={hearAbout} onChange={(event) => setHearAbout(event.target.value)} required>
          {hearAboutOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>
      {hearAbout === "Referral" && (
        <label className="wide">Who referred you?<input name="referralName" maxLength={120} placeholder="Name of the person or business" /></label>
      )}
      {hearAbout === "Other" && (
        <label className="wide">Please tell us where<input name="hearAboutOther" maxLength={120} placeholder="For example: a directory, event or social platform" /></label>
      )}
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent wide"><input name="consent" type="checkbox" required /> I agree that CoreTechSolution Ltd may use these details to reply to my enquiry.</label>
      <button className="button wide" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send questionnaire"}</button>
      {message && <p className={`form-message ${state}`} role="status">{message}</p>}
    </form>
  );
}
