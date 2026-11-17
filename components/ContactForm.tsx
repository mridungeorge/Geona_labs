"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT, ENGAGEMENTS } from "@/lib/config";
import { EASE } from "@/lib/motion";

type Values = {
  name: string;
  email: string;
  organisation: string;
  engagement: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = {
  name: "",
  email: "",
  organisation: "",
  engagement: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reduced = useReducedMotion();

  const update = (key: keyof Values, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (checked) setChecked(false);
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 2) {
      next.name = "Add the name we should reply to.";
    }
    if (!emailPattern.test(values.email.trim())) {
      next.email = "Add an email address in the form name@domain.com.";
    }
    if (values.message.trim().length < 20) {
      next.message = "Give us at least a sentence: 20 characters or more.";
    }
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setChecked(false);
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.focus();
      });
      return;
    }
    setChecked(true);
  };

  const fieldError = (key: keyof Values) =>
    errors[key] ? (
      <span id={`${key}-error`} className="error-text" aria-live="polite">
        {errors[key]}
      </span>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">
            Name <span className="text-[var(--accent-light)]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className="input"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your name"
          />
          {fieldError("name")}
        </div>

        <div className="field">
          <label htmlFor="email">
            Email <span className="text-[var(--accent-light)]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="input"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="name@organisation.com"
          />
          {fieldError("email")}
        </div>

        <div className="field">
          <label htmlFor="organisation">Organisation</label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            className="input"
            value={values.organisation}
            onChange={(event) => update("organisation", event.target.value)}
            placeholder="Optional"
          />
        </div>

        <div className="field">
          <label htmlFor="engagement">What you need</label>
          <select
            id="engagement"
            name="engagement"
            className="input"
            value={values.engagement}
            onChange={(event) => update("engagement", event.target.value)}
          >
            <option value="">Select one</option>
            {ENGAGEMENTS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">
          What are you working on? <span className="text-[var(--accent-light)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          className="input"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          placeholder="The workflow, the data you can and cannot move, and what a good result looks like."
        />
        <span id="message-hint" className="hint">
          Please do not paste sensitive or personal data. This form is not live yet.
        </span>
        {fieldError("message")}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="cta-glow">
          Send message
        </button>
        <span className="text-[12px] text-[var(--muted)]">
          Browser-only validation. Nothing leaves this page.
        </span>
      </div>

      <AnimatePresence>
        {checked ? (
          <motion.div
            className="status-panel"
            role="status"
            aria-live="polite"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="text-[14.5px] font-medium text-white">
              Not connected yet. Nothing was sent.
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--accent-light)]">
              The form validates in your browser and stops there: there is no
              backend, no email service and no storage. When an inbox is
              published, send the same details to{" "}
              <span className="placeholder">{CONTACT.email}</span> and we will
              reply within {CONTACT.responseTime}.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
