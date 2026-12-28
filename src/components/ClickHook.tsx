"use client";

// Visitor click hook: records only high-intent clicks (WhatsApp, call,
// email, pricing, contact, questionnaire, chat, quote, complaint, refund)
// plus one page_view per path per session, so the dashboard can show the
// visitor journey and where people drop off. Renders nothing and never
// blocks or changes the click itself.

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type ClickType =
  | "page_view"
  | "whatsapp"
  | "call"
  | "email"
  | "pricing"
  | "contact"
  | "questionnaire"
  | "chat"
  | "quote"
  | "complaint"
  | "refund";

const SESSION_KEY = "ct_click_session";
const VIEWS_KEY = "ct_page_views";
const DEDUPE_MS = 2000;
const lastSent = new Map<string, number>();

function sessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY) || "";
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id.slice(0, 64);
  } catch {
    return "";
  }
}

function send(clickType: ClickType, label: string, target: string) {
  const payload = JSON.stringify({
    click_type: clickType,
    label: label.replace(/\s+/g, " ").trim().slice(0, 80),
    page_path: window.location.pathname.slice(0, 300),
    target: target.slice(0, 300),
    referrer: (document.referrer || "").slice(0, 500),
    session_id: sessionId(),
  });
  try {
    const blob = new Blob([payload], { type: "application/json" });
    if (navigator.sendBeacon && navigator.sendBeacon("/api/click-hook", blob)) return;
  } catch {
    // fall through to fetch
  }
  try {
    fetch("/api/click-hook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // tracking must never break the page
  }
}

function classify(
  href: string,
  label: string
): { type: ClickType; target: string } | null {
  const lowerLabel = label.toLowerCase();
  const lowerHref = href.toLowerCase();

  if (lowerHref.startsWith("tel:")) return { type: "call", target: "tel:" };
  if (lowerHref.startsWith("mailto:")) return { type: "email", target: "mailto:" };
  if (
    lowerHref.includes("wa.me/") ||
    lowerHref.includes("api.whatsapp.com") ||
    lowerHref.includes("whatsapp.com/send")
  ) {
    return { type: "whatsapp", target: "whatsapp:" };
  }

  let path = "";
  if (href) {
    try {
      path = new URL(href, window.location.origin).pathname;
    } catch {
      path = "";
    }
  }

  if (path.startsWith("/complaint")) return { type: "complaint", target: path };
  if (path.startsWith("/refund-request") || path === "/refund") {
    return { type: "refund", target: path };
  }
  // A "get a quote" button usually links to contact/questionnaire; the
  // quote intent is the stronger signal, so it wins over the destination.
  if (/\b(quote|estimate)\b/.test(lowerLabel)) {
    return { type: "quote", target: path || window.location.pathname };
  }
  if (path.startsWith("/pricing")) return { type: "pricing", target: path };
  if (path.startsWith("/questionnaire")) return { type: "questionnaire", target: path };
  if (path.startsWith("/contact")) return { type: "contact", target: path };

  // Label-only fallbacks (buttons without a link, chat launcher, etc.).
  if (lowerLabel.includes("whatsapp")) return { type: "whatsapp", target: "whatsapp:" };
  if (lowerLabel.includes("complaint")) return { type: "complaint", target: path };
  if (lowerLabel.includes("refund")) return { type: "refund", target: path };
  if (lowerLabel.includes("questionnaire")) return { type: "questionnaire", target: path };
  if (lowerLabel.includes("pricing") || lowerLabel.includes("see prices")) {
    return { type: "pricing", target: path };
  }
  if (
    (lowerLabel.includes("chat with") || lowerLabel.includes("chat with us")) &&
    !lowerLabel.includes("close")
  ) {
    return { type: "chat", target: window.location.pathname };
  }
  if (lowerLabel.includes("contact us") || lowerLabel === "contact") {
    return { type: "contact", target: path };
  }
  return null;
}

export default function ClickHook() {
  const pathname = usePathname();

  // One page_view per path per session (mount + client-side navigation).
  useEffect(() => {
    if (!pathname) return;
    const timer = window.setTimeout(() => {
      try {
        const seen: string[] = JSON.parse(sessionStorage.getItem(VIEWS_KEY) || "[]");
        if (seen.includes(pathname)) return;
        seen.push(pathname);
        sessionStorage.setItem(VIEWS_KEY, JSON.stringify(seen.slice(-100)));
      } catch {
        // if storage is unavailable, still record the view once per mount
      }
      send("page_view", document.title || pathname, pathname);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      try {
        const el = event.target as Element | null;
        if (!el || typeof el.closest !== "function") return;
        const anchor = el.closest("a");
        const button = el.closest('button, [role="button"]');
        const node = anchor || button;
        if (!node) return;
        const href = anchor?.getAttribute("href") || "";
        const label = (
          node.getAttribute("aria-label") ||
          node.getAttribute("title") ||
          node.textContent ||
          ""
        )
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80);
        const hit = classify(href, label);
        if (!hit) return;
        const key = `${hit.type}|${label}|${hit.target}|${window.location.pathname}`;
        const now = Date.now();
        if (now - (lastSent.get(key) || 0) < DEDUPE_MS) return;
        lastSent.set(key, now);
        send(hit.type, label || hit.type, hit.target);
      } catch {
        // tracking must never break the click
      }
    }
    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
