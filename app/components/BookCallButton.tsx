"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CALENDLY_URL } from "../lib/site";
import { track } from "../lib/track";

type Step = "choose" | "calendar";

/**
 * "Book a Call" trigger. Opens an on-site modal that first asks how the
 * visitor wants to get in touch: pick a time on Calendly (shown inside the
 * modal) or send a message through the contact form. Plenty of people won't
 * book a calendar slot cold but will happily write.
 *
 * Still renders a real <a href> so middle-click / cmd-click / no-JS all keep
 * working — the modal only takes over a plain left click.
 */
export default function BookCallButton({
  className,
  children = "Book a Call",
  onClick,
}: {
  className?: string;
  children?: React.ReactNode;
  /** Extra work for the call site — e.g. closing the menu drawer. */
  onClick?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("choose");
  const [src, setSrc] = useState("");
  const [loaded, setLoaded] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const onContactPage = pathname === "/contact";

  const openModal = () => {
    // On /contact the form is already on screen, so skip the choice.
    if (onContactPage) showCalendar();
    else setStep("choose");
    setOpen(true);
    onClick?.();
  };

  function showCalendar() {
    track("calendly_click");
    // Calendly's embed view — drops their page chrome and themes the widget.
    // `embed_domain` is what tells Calendly it's running embedded.
    const params = new URLSearchParams({
      embed_domain: window.location.hostname,
      embed_type: "Inline",
      hide_gdpr_banner: "1",
      background_color: "0b0b0d",
      text_color: "ffffff",
      primary_color: "b4f03a",
    });
    setSrc(`${CALENDLY_URL}?${params.toString()}`);
    setLoaded(false);
    setStep("calendar");
  }

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const goToForm = () => {
    track("book_call_message_choice");
    setOpen(false);
  };

  // Calendly's embed posts calendly.event_scheduled to the parent window when
  // a booking completes: the real conversion, not just the click.
  useEffect(() => {
    if (!open) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
        track("calendly_booking_complete");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open]);

  // Lock body scroll + close on Escape while the modal is up.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const optionClass =
    "group flex h-full w-full flex-col items-start gap-3 rounded-2xl border border-line p-5 text-left transition-colors hover:border-accent focus-visible:border-accent focus-visible:outline-none sm:p-6";

  return (
    <>
      <a
        ref={triggerRef}
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        onClick={(e) => {
          track("book_call_open");
          // Let the browser handle new-tab/new-window intents normally.
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          openModal();
        }}
        className={className}
      >
        {children}
      </a>

      {/* Portaled to <body>: the header is fixed and the menu drawer is
          translated, and a transformed ancestor would capture position:fixed.
          `open` only ever flips from a click, so this never runs on the server. */}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
            <div
              onClick={close}
              aria-hidden="true"
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label={step === "calendar" ? "Book a call" : "Choose how to get in touch"}
              className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface ${
                step === "calendar" ? "h-[min(88dvh,54rem)] max-w-4xl" : "max-h-[88dvh] max-w-2xl"
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
                <div className="flex items-center gap-3">
                  {step === "calendar" && (
                    <button
                      type="button"
                      onClick={() => setStep("choose")}
                      aria-label="Back to options"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-white transition-colors hover:border-accent hover:text-accent"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M10 3L5 8l5 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {step === "calendar" ? "Book a call" : "Get in touch"}
                  </span>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M2 2l12 12M14 2L2 14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {step === "choose" ? (
                <div className="overflow-y-auto p-5 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    How would you like to talk?
                  </h2>
                  <p className="mt-2 text-sm text-muted sm:text-base">
                    Pick a time for a free 30-minute call, or send us a few details and we&apos;ll
                    reply by email.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
                    <button type="button" onClick={showCalendar} className={optionClass}>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                          <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span className="font-display text-lg font-semibold text-white">Book a call</span>
                      <span className="text-sm text-muted">
                        Choose a time that suits you. A 30-minute video call to walk through your store.
                      </span>
                      <span className="mt-auto pt-1 font-display text-xs font-semibold uppercase tracking-wide text-white transition-colors group-hover:text-accent">
                        Pick a time →
                      </span>
                    </button>

                    <Link href="/contact" onClick={goToForm} className={optionClass}>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-white">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                          <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="font-display text-lg font-semibold text-white">Send a message</span>
                      <span className="text-sm text-muted">
                        Not ready for a call? Tell us about your store and we&apos;ll get back to you by
                        email.
                      </span>
                      <span className="mt-auto pt-1 font-display text-xs font-semibold uppercase tracking-wide text-white transition-colors group-hover:text-accent">
                        Go to the form →
                      </span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="relative flex-1 bg-surface">
                  {!loaded && (
                    <span className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                      Loading calendar…
                    </span>
                  )}
                  <iframe
                    src={src}
                    title="Book a call with Cracktab"
                    onLoad={() => setLoaded(true)}
                    className="h-full w-full"
                  />
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
