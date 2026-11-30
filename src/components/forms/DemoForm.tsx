"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Mail, RotateCcw } from "lucide-react";
import { business, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export type FieldConfig = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "select" | "textarea" | "year";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  half?: boolean;
  min?: number;
  max?: number;
  autoComplete?: string;
  defaultValue?: string;
  hint?: string;
};

type Props = {
  /** Used for headings in the WhatsApp/email hand-off. */
  subject: string;
  fields: FieldConfig[];
  submitLabel?: string;
  tone?: "dark" | "light";
  className?: string;
};

type Values = Record<string, string>;

// Kenyan mobile/landline numbers, local (07.., 01.., 02..) or international (+254 / 254) format.
const phonePattern = /^(?:\+?254|0)\d{9}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FieldConfig, raw: string): string | undefined {
  const value = raw.trim();
  if (!value) return field.required ? `Please enter ${article(field.label)}.` : undefined;
  switch (field.type) {
    case "email":
      if (!emailPattern.test(value)) return "Please enter a valid email address, e.g. name@example.com.";
      break;
    case "tel":
      if (!phonePattern.test(value.replace(/[\s-]/g, "")))
        return "Please enter a valid Kenyan phone number, e.g. 0712 345 678 or +254 712 345 678.";
      break;
    case "number":
    case "year": {
      const n = Number(value.replace(/,/g, ""));
      if (Number.isNaN(n)) return "Please enter a number.";
      if (field.min !== undefined && n < field.min) return `Please enter a value of at least ${field.min}.`;
      if (field.max !== undefined && n > field.max) return `Please enter a value no greater than ${field.max}.`;
      break;
    }
    case "textarea":
      if (field.required && value.length < 10) return "Please add a little more detail (at least 10 characters).";
      break;
    default:
      if (field.required && value.length < 2) return `Please enter ${article(field.label)}.`;
  }
  return undefined;
}

function article(label: string) {
  const l = label.toLowerCase();
  return /^[aeiou]/.test(l) ? `an ${l}` : `a ${l}`;
}

/**
 * Accessible, validated form for the concept site. It never transmits data: a successful submit
 * shows a clear "demo only" confirmation and offers to continue via WhatsApp or email instead.
 */
export function DemoForm({ subject, fields, submitLabel = "Submit enquiry", tone = "dark", className }: Props) {
  const uid = useId();
  const initial = Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""]));
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const light = tone === "light";

  function setValue(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      const field = fields.find((f) => f.name === name)!;
      setErrors((e) => ({ ...e, [name]: validateField(field, value) }));
    }
  }

  function onBlur(field: FieldConfig) {
    setTouched((t) => ({ ...t, [field.name]: true }));
    setErrors((e) => ({ ...e, [field.name]: validateField(field, values[field.name]) }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = Object.fromEntries(fields.map((f) => [f.name, validateField(f, values[f.name])]));
    setErrors(nextErrors);
    setTouched(Object.fromEntries(fields.map((f) => [f.name, true])));
    const firstInvalid = fields.find((f) => nextErrors[f.name]);
    if (firstInvalid) {
      setShowSummary(true);
      document.getElementById(`${uid}-${firstInvalid.name}`)?.focus();
      return;
    }
    setShowSummary(false);
    setSubmitted(true);
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }

  const summary = fields
    .filter((f) => values[f.name]?.trim())
    .map((f) => `${f.label}: ${values[f.name].trim()}`)
    .join("\n");
  const handoff = `${subject}\n\n${summary}`;
  const errorCount = Object.values(errors).filter(Boolean).length;

  const inputBase = cn(
    "w-full rounded-xl border px-4 text-sm transition-colors focus:outline-none",
    light
      ? "border-ink/15 bg-white text-ink placeholder:text-graphite/70 focus:border-ink"
      : "border-white/10 bg-ink text-white placeholder:text-mist focus:border-white/50",
  );

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className={cn(
              "rounded-[1.25rem] border p-6 sm:p-8",
              light ? "border-ink/10 bg-paper text-ink" : "border-white/10 bg-ink",
            )}
          >
            <CheckCircle2 aria-hidden className="size-8" />
            <h3 className="mt-5 font-display text-3xl">Details checked — nothing has been sent</h3>
            <p className={cn("mt-3 text-sm leading-relaxed", light ? "text-graphite" : "text-silver")}>
              This is a demonstration form on an independent concept website. Your details passed validation but have{" "}
              <strong>not</strong> been sent to Vozilo Motors or stored anywhere. To make a real enquiry, contact the
              dealership directly—your details are pre-filled below for convenience.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappUrl(handoff)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                  light ? "bg-ink text-white hover:bg-charcoal" : "bg-white text-ink hover:bg-silver",
                )}
              >
                <WhatsAppIcon className="size-4" /> Continue on WhatsApp
              </a>
              <a
                href={`mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors",
                  light ? "border-ink/20 hover:border-ink" : "border-white/20 hover:border-white",
                )}
              >
                <Mail aria-hidden className="size-4" /> Email instead
              </a>
              <button
                type="button"
                onClick={reset}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold",
                  light ? "text-graphite hover:text-ink" : "text-silver hover:text-white",
                )}
              >
                <RotateCcw aria-hidden className="size-4" /> Start again
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            noValidate
            onSubmit={onSubmit}
            aria-describedby={`${uid}-demo-note`}
          >
            <p
              id={`${uid}-demo-note`}
              className={cn(
                "mb-6 flex items-start gap-2 rounded-xl border px-4 py-3 text-xs leading-relaxed",
                light ? "border-ink/10 bg-paper text-graphite" : "border-white/10 bg-white/[0.03] text-silver",
              )}
            >
              <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              <span>
                <strong className={light ? "text-ink" : "text-white"}>Demo form.</strong> Submissions are validated
                but not sent to Vozilo Motors. No backend has been connected.
              </span>
            </p>

            {showSummary && errorCount > 0 && (
              <div role="alert" className="mb-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => {
                const id = `${uid}-${f.name}`;
                const err = errors[f.name];
                const describedBy = [err ? `${id}-error` : null, f.hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
                const common = {
                  id,
                  name: f.name,
                  value: values[f.name],
                  required: f.required,
                  "aria-invalid": err ? true : undefined,
                  "aria-describedby": describedBy,
                  onBlur: () => onBlur(f),
                };
                return (
                  <div key={f.name} className={cn(f.half ? "sm:col-span-1" : "sm:col-span-2")}>
                    <label
                      htmlFor={id}
                      className={cn("mb-2 block text-xs font-semibold", light ? "text-ink" : "text-silver")}
                    >
                      {f.label}
                      {f.required ? (
                        <span aria-hidden className="text-mist"> *</span>
                      ) : (
                        <span className={cn("font-normal", light ? "text-graphite" : "text-mist")}> (optional)</span>
                      )}
                    </label>
                    {f.type === "select" ? (
                      <select
                        {...common}
                        onChange={(e) => setValue(f.name, e.target.value)}
                        className={cn(inputBase, "h-12 appearance-none", err && "border-red-400")}
                      >
                        <option value="">{f.placeholder ?? "Select an option"}</option>
                        {f.options?.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : f.type === "textarea" ? (
                      <textarea
                        {...common}
                        rows={5}
                        placeholder={f.placeholder}
                        onChange={(e) => setValue(f.name, e.target.value)}
                        className={cn(inputBase, "resize-y py-3", err && "border-red-400")}
                      />
                    ) : (
                      <input
                        {...common}
                        type={f.type === "year" ? "number" : f.type ?? "text"}
                        inputMode={f.type === "number" || f.type === "year" ? "numeric" : f.type === "tel" ? "tel" : undefined}
                        min={f.min}
                        max={f.max}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        onChange={(e) => setValue(f.name, e.target.value)}
                        className={cn(inputBase, "h-12", err && "border-red-400")}
                      />
                    )}
                    {f.hint && !err && (
                      <p id={`${id}-hint`} className={cn("mt-1.5 text-xs", light ? "text-graphite" : "text-mist")}>
                        {f.hint}
                      </p>
                    )}
                    {err && (
                      <p id={`${id}-error`} className={cn("mt-1.5 text-xs", light ? "text-red-700" : "text-red-300")}>
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <button
              type="submit"
              className={cn(
                "mt-8 inline-flex w-full items-center justify-center rounded-full px-7 py-4 text-sm font-semibold transition-colors sm:w-auto",
                light ? "bg-ink text-white hover:bg-charcoal" : "bg-white text-ink hover:bg-silver",
              )}
            >
              {submitLabel}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
