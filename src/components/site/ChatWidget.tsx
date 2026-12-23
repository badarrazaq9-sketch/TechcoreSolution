"use client";
import { useEffect, useRef, useState } from "react";

// CoreTechSolution website chat, same pattern as DezignLoop: no upfront
// form, quick-tap questions, small form only for serious visitors.
// Colours match the site identity (deep teal, gold accent).
type Msg = { id: string; sender: string; body: string };

const QUICK = [
  "Who is CoreTechSolution?",
  "I need a website or software",
  "Payment name on my statement",
  "Complaint or refund",
  "Get a free quote",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [phone, setPhone] = useState("");
  const [when, setWhen] = useState("");
  const [project, setProject] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const token = () => localStorage.getItem("ct_chat_token") || "";

  async function poll() {
    const t = token();
    if (!t) return;
    try {
      const r = await fetch(`/api/chat?token=${encodeURIComponent(t)}`);
      const d = await r.json();
      if (Array.isArray(d.messages) && d.messages.length) setMsgs(d.messages);
    } catch {}
  }

  useEffect(() => {
    if (!open) return;
    poll();
    const i = setInterval(poll, 5000);
    return () => clearInterval(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  async function send(override?: string) {
    const body = (override ?? text).trim();
    if (!body) return;
    setError("");
    setNotice("");
    setText("");
    setMsgs((m) => [...m, { id: `tmp-${Date.now()}`, sender: "visitor", body }]);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token() || undefined,
          name,
          email,
          message: body,
          page: window.location.href,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "failed");
      if (d.token) localStorage.setItem("ct_chat_token", d.token);
      if (d.reply) {
        setMsgs((m) => [...m, { id: `ai-${Date.now()}`, sender: "ai", body: d.reply }]);
      }
      if (d.saved === false) {
        setNotice("This chat could not save your message just now. For anything important, please use the contact, complaint or refund form on this website.");
      }
      if (d.showLeadForm) setShowForm(true);
      poll();
    } catch (e) {
      setError(e instanceof Error && e.message !== "failed" ? e.message : "Message could not be sent. Please try again in a moment.");
    }
  }

  async function submitForm() {
    if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !phone.trim() || !project.trim()) {
      setError("Please add name, email, phone and a line about what you need.");
      return;
    }
    setShowForm(false);
    send(`Lead form: ${name}, ${email}, phone ${phone}, project ${project}${when.trim() ? `, preferred time ${when}` : ""}`);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end font-sans">
      {open && (
        <div className="mb-3 flex h-[min(500px,calc(100dvh-140px))] w-[350px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-[24px] border border-[#0d4f4a]/20 bg-[#fffdf7] text-[#17201e] shadow-2xl shadow-[#083a36]/25">
          <div className="bg-gradient-to-r from-[#083a36] to-[#0d4f4a] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-dark.svg" alt="CoreTechSolution Ltd" className="h-8 w-auto rounded bg-white/95 px-1.5 py-0.5" />
              <div>
                <p className="text-sm font-semibold">Chat with CoreTechSolution</p>
                <p className="text-xs text-teal-50/90">DezignLoop and TechCore Studio, operated by CoreTechSolution Ltd.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {msgs.length === 0 && (
              <>
                <p className="rounded-[18px] rounded-bl-md bg-white px-3 py-2 text-sm text-[#39423f] shadow-sm ring-1 ring-[#0d4f4a]/10">
                  Hi! CoreTechSolution Ltd operates DezignLoop (USA focus) and TechCore Studio (UK focus). Ask me about a project, a payment on your statement, or a complaint or refund.
                </p>
                <div className="flex flex-wrap gap-2 pb-1">
                  {QUICK.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0d4f4a] shadow-sm ring-1 ring-[#c98a2d]/40 transition hover:bg-[#f7f3ea]">{q}</button>
                  ))}
                </div>
              </>
            )}
            {msgs.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === "visitor"
                    ? "ml-auto w-fit max-w-[85%] rounded-[18px] rounded-br-md bg-[#0d4f4a] px-3 py-2 text-sm text-white shadow-sm"
                    : "mr-auto w-fit max-w-[85%] rounded-[18px] rounded-bl-md bg-white px-3 py-2 text-sm text-[#39423f] shadow-sm ring-1 ring-[#0d4f4a]/10"
                }
              >
                {m.body}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="px-4 pb-2">
            <button onClick={() => setShowForm(!showForm)} className="w-full rounded-full bg-gradient-to-r from-[#c98a2d] to-[#e5c47c] px-3 py-2 text-sm font-semibold text-[#17201e] shadow-md shadow-[#c98a2d]/25 transition hover:brightness-105">
              Talk to our team
            </button>
            {showForm && (
              <div className="mt-2 space-y-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" type="email" className="w-full rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone" className="w-full rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]" />
                <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="Preferred time (optional), for example tomorrow 10am" className="w-full rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]" />
                <input value={project} onChange={(e) => setProject(e.target.value)} placeholder="What do you need, for example a business website" className="w-full rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]" />
                <button onClick={submitForm} className="w-full rounded-full bg-[#0d4f4a] px-3 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#083a36]">Send details</button>
              </div>
            )}
          </div>
          {notice && <p className="px-4 pb-1 text-xs font-medium text-[#8a5a12]">{notice}</p>}
          {error && <p className="px-4 pb-1 text-xs font-medium text-red-700">{error}</p>}
          <div className="flex gap-2 px-4 pb-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your message"
              className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-[#17201e] shadow-inner outline-none ring-1 ring-[#0d4f4a]/20 placeholder:text-[#5d6864] focus:ring-2 focus:ring-[#0d4f4a]"
            />
            <button
              onClick={() => send()}
              className="rounded-full bg-[#0d4f4a] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-[#0d4f4a]/30 transition hover:bg-[#083a36]"
            >
              Send
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Chat with CoreTechSolution"}
        title="Chat with CoreTechSolution"
        className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#083a36] to-[#0d4f4a] py-2.5 pl-4 pr-3 text-sm font-semibold text-white shadow-xl shadow-[#083a36]/30 transition hover:scale-[1.03]"
      >
        {!open && <span>Questions? Chat with us</span>}
        <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e5c47c] text-base text-[#17201e]">
          {open ? "×" : "💬"}
        </span>
      </button>
    </div>
  );
}
