import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Download } from "lucide-react";
import { isAdmin } from "@/lib/admin/session";
import { listSubscribers, newsletterEnabled } from "@/lib/newsletter";
import { getSenderConfig } from "@/lib/forms/config";
import { formatDate, cn } from "@/lib/format";
import { AdminNav } from "../AdminNav";
import { deleteSubscriberAction } from "./actions";

export const metadata: Metadata = { title: "Newsletter subscribers", robots: { index: false, follow: false } };

export default function SubscribersPage() {
  return (
    <section className="container-luxe pb-24 pt-36 sm:pt-44">
      <Suspense fallback={<p className="text-sm text-mist">Loading…</p>}>
        <Content />
      </Suspense>
    </section>
  );
}

const tone = { confirmed: "border-emerald-300/40 text-emerald-200", pending: "border-amber-300/40 text-amber-200", unsubscribed: "border-white/25 text-silver" };

async function Content() {
  if (!(await isAdmin())) redirect("/admin");
  const subs = await listSubscribers();
  const n = (s: string) => subs.filter((x) => x.status === s).length;
  return (
    <div>
      <AdminNav active="subscribers" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-mist">Newsletter</p>
          <h1 className="mt-3 font-display text-5xl">Subscribers</h1>
          <p className="mt-3 text-sm text-silver">
            {n("confirmed")} confirmed · {n("pending")} pending · {n("unsubscribed")} unsubscribed
          </p>
        </div>
        <a href="/admin/subscribers/export" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:border-white">
          <Download aria-hidden className="size-4" /> Export confirmed (CSV)
        </a>
      </div>
      {!newsletterEnabled() && <p className="mt-6 text-sm text-amber-200">Sign-up is switched off (storage or SESSION_SECRET missing).</p>}
      {newsletterEnabled() && !getSenderConfig() && (
        <p className="mt-6 max-w-2xl text-sm text-amber-100">
          Confirmation emails are not switched on (no email provider is configured), so new sign-ups stay <strong>pending</strong>. Set RESEND_API_KEY and
          FORMS_FROM_EMAIL to send confirmation links. Only confirmed addresses should be emailed.
        </p>
      )}
      <ul className="mt-10 divide-y divide-white/10 rounded-[1.25rem] border border-white/10 bg-charcoal">
        {subs.map((s) => (
          <li key={s.email} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <span className="min-w-0">
              <span className="block truncate font-medium">{s.email}</span>
              <span className="text-xs text-mist">Signed up {formatDate(s.createdAt)}</span>
            </span>
            <span className="flex items-center gap-4">
              <span className={cn("rounded-full border px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.15em]", tone[s.status])}>{s.status}</span>
              <form action={deleteSubscriberAction}>
                <input type="hidden" name="email" value={s.email} />
                <details>
                  <summary className="cursor-pointer list-none text-xs text-mist hover:text-white">Delete…</summary>
                  <button className="mt-2 rounded-full border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/10">Delete permanently</button>
                </details>
              </form>
            </span>
          </li>
        ))}
        {subs.length === 0 && <li className="p-10 text-center text-silver">No subscribers yet.</li>}
      </ul>
    </div>
  );
}
