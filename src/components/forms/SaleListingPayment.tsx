"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Smartphone } from "lucide-react";
import { formatDate, formatKES } from "@/lib/format";

type Phase = { name: "idle" | "sending" | "waiting" | "paid" | "failed"; id?: string; message?: string; reviewDate?: string | null };

const modeNote = {
  simulated: "Test mode: no M-Pesa prompt is sent and nothing is charged. The site owner confirms test payments in the back office.",
  sandbox: "Sandbox: Safaricom's test environment. No real money moves.",
  live: "You will get an M-Pesa prompt on your phone. Enter your PIN to pay.",
} as const;

/** Pay the one-time vehicle review & listing fee for a just-submitted sale-on-behalf request, then follow it until confirmed. */
export function SaleListingPayment({ leadId, fee, mode }: { leadId: string; fee: number; mode: keyof typeof modeNote }) {
  const [number, setNumber] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "idle" });

  useEffect(() => {
    if (phase.name !== "waiting" || !phase.id) return;
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      const r = await fetch(`/api/payments/listing/${phase.id}`)
        .then((x) => x.json())
        .catch(() => null);
      if (r?.status === "paid") setPhase({ name: "paid", id: phase.id, reviewDate: r.reviewDate });
      else if (r?.status === "failed") setPhase({ name: "failed", message: r.failureReason ?? "The payment was not completed." });
      else if (tries >= 40) setPhase({ name: "failed", message: "We have not heard back yet. If you paid, please contact us and quote your reference." });
    }, 3000);
    return () => clearInterval(timer);
  }, [phase]);

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setPhase({ name: "sending" });
    const res = await fetch("/api/payments/listing", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ leadId, phone: number }) }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { id?: string; error?: string } | null;
    setPhase(res?.ok && data?.id ? { name: "waiting", id: data.id } : { name: "failed", message: data?.error ?? "We could not start the payment. Please try again." });
  }

  if (phase.name === "paid")
    return (
      <p role="status" className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-600/20 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        <CheckCircle2 aria-hidden className="size-4 shrink-0" /> Payment received.{" "}
        {phase.reviewDate ? (
          <>
            Your vehicle review is booked for <strong>{formatDate(phase.reviewDate)}</strong>.
          </>
        ) : (
          "We will be in touch to arrange your vehicle review."
        )}
      </p>
    );

  const busy = phase.name === "sending" || phase.name === "waiting";
  return (
    <form onSubmit={pay} className="mt-6 space-y-3 rounded-[1.25rem] border border-ink/10 bg-paper p-5 text-sm text-ink">
      <p className="font-semibold">Pay the {formatKES(fee)} listing fee to book your vehicle review</p>
      <p className="text-xs text-graphite">Your vehicle is reviewed once this is paid, then listed for sale.</p>
      <label className="block text-xs text-graphite">
        M-Pesa number
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          disabled={busy}
          required
          inputMode="tel"
          placeholder="07XX XXX XXX"
          className="mt-1 h-11 w-full max-w-xs rounded-xl border border-ink/15 bg-white px-3 text-sm text-ink focus:border-ink focus:outline-none"
        />
      </label>
      <button disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-charcoal disabled:cursor-wait disabled:opacity-70">
        {busy ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Smartphone aria-hidden className="size-4" />}
        {phase.name === "waiting" ? "Waiting for your payment…" : `Pay ${formatKES(fee)}`}
      </button>
      <p className="text-xs text-graphite">{modeNote[mode]}</p>
      {phase.name === "failed" && (
        <p role="alert" className="text-sm text-red-700">
          {phase.message}
        </p>
      )}
    </form>
  );
}
