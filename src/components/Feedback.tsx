"use client";

import { useState } from "react";
import { sendFeedback, supabaseReady } from "@/lib/supabase";
import { release } from "@/lib/release";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "done" | "error";

export default function Feedback() {
  const [device, setDevice] = useState("");
  const [androidVersion, setAndroidVersion] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const canSubmit = device.trim().length > 0 && message.trim().length >= 4 && status !== "sending";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("sending");
    const ok = await sendFeedback({
      device: device.trim(),
      android_version: androidVersion.trim() || undefined,
      build: release.version,
      rating: rating || undefined,
      message: message.trim(),
      contact: contact.trim() || undefined,
    });
    setStatus(ok ? "done" : "error");
  }

  return (
    <section id="feedback" className="section section-alt">
      <div className="wrap wrap-narrow">
        <Reveal>
          <span className="eyebrow">07 — Public test</span>
          <h2 className="section-title">
            Found something odd? <span className="gradient-text">Tell us.</span>
          </h2>
          <p className="section-lede">
            This build hasn&apos;t been verified across devices yet — your sensor, your Android build,
            your results. Reports go straight into the project&apos;s Supabase database.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {status === "done" ? (
            <div className="fb-success card">
              <ApertureCheck />
              <h3>Thanks — logged.</h3>
              <p>Your report is in. If you left contact details, expect a follow-up when it&apos;s fixed.</p>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form className="fb-form card" onSubmit={onSubmit}>
              {!supabaseReady && (
                <p className="fb-offline">Feedback storage isn&apos;t configured in this environment yet — the form will not submit.</p>
              )}
              <div className="fb-row">
                <Field label="Device *" htmlFor="device">
                  <input
                    id="device"
                    required
                    placeholder="e.g. Samsung Galaxy S23"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                  />
                </Field>
                <Field label="Android version" htmlFor="androidv">
                  <input
                    id="androidv"
                    placeholder="e.g. 14"
                    value={androidVersion}
                    onChange={(e) => setAndroidVersion(e.target.value)}
                  />
                </Field>
              </div>

              <Field label="How did it go?" htmlFor="rating">
                <div className="fb-stars" id="rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      aria-label={`${n} star`}
                      className={`fb-star ${(hoverRating || rating) >= n ? "on" : ""}`}
                      onMouseEnter={() => setHoverRating(n)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(n)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="What happened? *" htmlFor="message">
                <textarea
                  id="message"
                  required
                  minLength={4}
                  rows={4}
                  placeholder="RAW capture crashed when switching to the front camera with Natural tone mapping on…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </Field>

              <Field label="Contact (optional)" htmlFor="contact">
                <input
                  id="contact"
                  placeholder="email or @telegram, if you want a reply"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </Field>

              <div className="fb-foot">
                <span className="fb-build mono">tagged to build v{release.version}</span>
                <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
                  {status === "sending" ? "Sending…" : "Send report"}
                </button>
              </div>
              {status === "error" && <p className="fb-error">Couldn&apos;t send that just now — please try again in a moment.</p>}
            </form>
          )}
        </Reveal>
      </div>

      <style jsx>{`
        .section-alt {
          background: var(--bg-soft);
          border-block: 1px solid var(--line);
        }
        .fb-form {
          margin-top: 40px;
          padding: clamp(22px, 3vw, 34px);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .fb-offline {
          margin: 0;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          background: rgba(255, 82, 82, 0.1);
          border: 1px solid rgba(255, 82, 82, 0.3);
          color: #ffb3b3;
          font-size: 13px;
        }
        .fb-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        .fb-stars {
          display: flex;
          gap: 6px;
        }
        .fb-star {
          background: none;
          border: none;
          font-size: 26px;
          line-height: 1;
          cursor: pointer;
          color: var(--line-strong);
          transition: color 0.15s, transform 0.15s;
          padding: 2px;
        }
        .fb-star.on {
          color: var(--amber);
          transform: scale(1.1);
        }
        .fb-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 4px;
        }
        .fb-build {
          font-size: 12px;
          color: var(--text-dimmer);
        }
        .fb-error {
          margin: 0;
          color: var(--danger);
          font-size: 13px;
        }
        .fb-success {
          margin-top: 40px;
          padding: 48px 30px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .fb-success h3 {
          font-size: 22px;
          color: var(--text);
        }
        .fb-success p {
          color: var(--text-dim);
          max-width: 40ch;
          font-size: 14.5px;
        }
        @media (max-width: 560px) {
          .fb-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <style jsx global>{`
        .fb-form input,
        .fb-form textarea {
          width: 100%;
          background: var(--bg-elevated);
          border: 1px solid var(--line-strong);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          color: var(--text);
          font-family: var(--font-sans);
          font-size: 14.5px;
          resize: vertical;
          transition: border-color 0.2s;
        }
        .fb-form input:focus,
        .fb-form textarea:focus {
          outline: none;
          border-color: var(--amber);
        }
        .fb-field-label {
          display: block;
          font-size: 12.5px;
          color: var(--text-dim);
          margin-bottom: 8px;
          font-weight: 600;
        }
      `}</style>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="fb-field">
      <span className="fb-field-label">{label}</span>
      {children}
    </label>
  );
}

function ApertureCheck() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="26" stroke="var(--ok)" strokeWidth="2" opacity="0.4" />
      <path d="M18 29l7 7 13-15" stroke="var(--ok)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
