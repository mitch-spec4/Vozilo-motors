import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Download, LogOut, Trash2 } from "lucide-react";
import { adminConfigured, isAdmin } from "@/lib/admin/session";
import { listEnquiries } from "@/lib/forms/store";
import { formDefinitions } from "@/lib/forms/definitions";
import { getDeliveryMode, getRetentionDays } from "@/lib/forms/config";
import type { FormKind } from "@/lib/forms/types";
import { formatDate, cn } from "@/lib/format";
import { deleteEnquiryAction, logoutAction } from "./actions";
import { LoginForm } from "./LoginForm";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = {
  title: "Enquiry inbox",
  robots: { index: false, follow: false },
};

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <section className="container-luxe pb-24 pt-36 sm:pt-44">
      <Suspense fallback={<p className="text-sm text-mist">Loading…</p>}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function AdminContent({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  if (!adminConfigured()) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-display text-5xl">Enquiry inbox</h1>
        <p className="mt-4 text-silver">
          The inbox is switched off until the owner sets the <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code>{" "}
          environment variables.
        </p>
      </div>
    );
  }

  if (!(await isAdmin())) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-display text-5xl">Enquiry inbox</h1>
        <p className="mt-4 text-silver">For the owner of this concept site. Enquiries are private.</p>
        <LoginForm />
      </div>
    );
  }

  const sp = await searchParams;
  const kindParam = typeof sp.kind === "string" ? sp.kind : "";
  const kind = kindParam in formDefinitions ? (kindParam as FormKind) : undefined;
  const all = await listEnquiries(500);
  const items = kind ? all.filter((i) => i.kind === kind) : all;
  const mode = getDeliveryMode();

  return (
    <div>
      <AdminNav active="enquiries" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-mist">Private inbox</p>
          <h1 className="mt-3 font-display text-5xl">Enquiries</h1>
          <p className="mt-3 max-w-xl text-sm text-silver">
            Mode: <strong className="text-white">{mode === "live" ? "live (emailed to Vozilo)" : "demo (not sent to Vozilo)"}</strong>
            . Enquiries are deleted automatically after {getRetentionDays()} days.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/export" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:border-white">
            <Download aria-hidden className="size-4" /> Export CSV
          </a>
          <form action={logoutAction}>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:border-white">
              <LogOut aria-hidden className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </div>

      <nav aria-label="Filter by form" className="mt-10 flex flex-wrap gap-2">
        <FilterLink href="/admin" active={!kind} label={`All ${all.length}`} />
        {(Object.keys(formDefinitions) as FormKind[]).map((k) => (
          <FilterLink
            key={k}
            href={`/admin?kind=${k}`}
            active={kind === k}
            label={`${formDefinitions[k].label} ${all.filter((i) => i.kind === k).length}`}
          />
        ))}
      </nav>

      {items.length === 0 ? (
        <p className="mt-12 rounded-[1.25rem] border border-dashed border-white/15 px-6 py-16 text-center text-silver">
          No enquiries yet.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {items.map((i) => {
            const name = i.fields.find((f) => f.name === "name")?.value ?? "—";
            const contact = i.fields.find((f) => f.name === "phone")?.value ?? i.fields.find((f) => f.name === "email")?.value ?? "";
            return (
              <li key={i.pathname} className="rounded-[1.25rem] border border-white/10 bg-charcoal">
                <details className="group">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-5">
                    <span>
                      <span className="block font-semibold">{name}</span>
                      <span className="block text-xs text-mist">
                        {i.label}
                        {i.vehicle ? ` · ${i.vehicle.title}` : ""} · {contact}
                      </span>
                    </span>
                    <span className="text-right text-xs text-mist">
                      <time dateTime={i.receivedAt}>{formatDate(i.receivedAt)}</time>
                      <span className="block">Ref {i.id}{i.email === "sent" ? " · emailed" : i.email === "failed" ? " · email failed" : ""}</span>
                    </span>
                  </summary>
                  <div className="border-t border-white/10 p-5">
                    <dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
                      {i.fields.map((f) => (
                        <div key={f.name} className={f.name === "message" || f.name === "condition" || f.name === "notes" || f.name === "comments" ? "sm:col-span-2" : ""}>
                          <dt className="text-xs text-mist">{f.label}</dt>
                          <dd className="mt-1 whitespace-pre-wrap break-words">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      {i.vehicle && (
                        <Link href={`/vehicles/${i.vehicle.slug}`} className="text-sm underline underline-offset-4">
                          View vehicle page
                        </Link>
                      )}
                      <form action={deleteEnquiryAction} className="ml-auto">
                        <input type="hidden" name="pathname" value={i.pathname} />
                        <details>
                          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-xs text-mist hover:text-white">
                            <Trash2 aria-hidden className="size-3.5" /> Delete…
                          </summary>
                          <button className="mt-2 rounded-full border border-red-400/50 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/10">
                            Permanently delete this enquiry
                          </button>
                        </details>
                      </form>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
        active ? "border-white bg-white text-ink" : "border-white/15 text-silver hover:border-white/40 hover:text-white",
      )}
    >
      {label}
    </Link>
  );
}
