import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { LogOut, Plus } from "lucide-react";
import { accountsEnabled, currentUser } from "@/lib/accounts/session";
import { readAllStock } from "@/lib/stock/store";
import { vehicleTitle, type ListingStatus, type Vehicle } from "@/lib/stock/types";
import { formatDate, formatKES, cn } from "@/lib/format";
import { Notice } from "@/components/ui/Notice";
import { ButtonLink } from "@/components/ui/Button";
import { AuthForms } from "./AuthForms";
import { DeleteAccount } from "./DeleteAccount";
import { deleteListingAction, logoutAction, markSoldAction } from "./actions";

export const metadata: Metadata = {
  title: "Your account",
  description: "Sign in to post and manage vehicle listings on this concept site.",
  robots: { index: false, follow: false },
};

export default function AccountPage({ searchParams }: PageProps<"/account">) {
  return (
    <section className="container-luxe pb-24 pt-36 sm:pt-44">
      <Suspense fallback={<p className="text-sm text-mist">Loading…</p>}>
        <AccountContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

const statusLabel: Record<ListingStatus, { text: string; tone: string }> = {
  pending: { text: "Pending review", tone: "border-amber-300/40 text-amber-200" },
  published: { text: "Live", tone: "border-emerald-300/40 text-emerald-200" },
  rejected: { text: "Needs changes", tone: "border-red-300/40 text-red-200" },
  sold: { text: "Sold", tone: "border-white/25 text-silver" },
};

async function AccountContent({ searchParams }: { searchParams: PageProps<"/account">["searchParams"] }) {
  const sp = await searchParams;

  if (!accountsEnabled()) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-display text-5xl">Your account</h1>
        <p className="mt-4 text-silver">Accounts are not switched on for this site yet.</p>
      </div>
    );
  }

  const user = await currentUser();
  if (!user) {
    return (
      <div>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-mist">Dealers &amp; sellers</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Post your vehicle</h1>
          <p className="mt-4 text-silver">
            Create a free account to list a car for sale. {sp.deleted ? "Your account and listings have been deleted." : ""}
          </p>
          <Notice className="mt-8 text-left" title="How this works on the concept site">
            This is an independent concept site, not Vozilo Motors. Listings are reviewed by the site owner before they
            appear here, and enquiries go to the owner&apos;s inbox. They are not posted on vozilo.co.ke.
          </Notice>
        </div>
        <div className="mt-12">
          <AuthForms />
        </div>
      </div>
    );
  }

  const mine = (await readAllStock()).filter((v) => v.ownerId === user.id).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-mist">{user.type === "dealer" ? `Dealer · ${user.company}` : "Private seller"}</p>
          <h1 className="mt-3 font-display text-5xl">Hello, {user.name.split(" ")[0]}</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/account/listings/new">
            <Plus aria-hidden className="size-4" /> Post a vehicle
          </ButtonLink>
          <form action={logoutAction}>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold hover:border-white">
              <LogOut aria-hidden className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </div>

      {sp.saved && (
        <p role="status" className="mt-8 rounded-xl border border-emerald-300/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
          {sp.saved === "created" ? "Thanks — your listing was submitted and is waiting for review." : "Your changes were saved and the listing is waiting for review again."}
        </p>
      )}

      <h2 className="mt-14 font-display text-3xl">Your listings</h2>
      {mine.length === 0 ? (
        <p className="mt-6 rounded-[1.25rem] border border-dashed border-white/15 px-6 py-16 text-center text-silver">
          You have not posted anything yet.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {mine.map((v) => (
            <ListingRow key={v.slug} v={v} />
          ))}
        </ul>
      )}

      <div className="mt-20 border-t border-white/10 pt-10">
        <h2 className="font-display text-2xl">Your data</h2>
        <p className="mt-2 max-w-xl text-sm text-mist">
          Signed in as {user.email}. You can delete your account at any time; this also deletes your listings and photos.
        </p>
        <DeleteAccount />
      </div>
    </div>
  );
}

function ListingRow({ v }: { v: Vehicle }) {
  const s = statusLabel[v.status];
  return (
    <li className="rounded-[1.25rem] border border-white/10 bg-charcoal p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap">
        <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-carbon">
          <Image src={v.images[0]} alt="" fill sizes="112px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{vehicleTitle(v)}</p>
          <p className="text-sm text-mist">
            {v.price ? formatKES(v.price) : "No price"} · updated {formatDate(v.updatedAt)}
          </p>
          <span className={cn("mt-2 inline-block rounded-full border px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.15em]", s.tone)}>{s.text}</span>
          {v.status === "rejected" && v.rejectionReason && <p className="mt-2 text-sm text-red-200">Reason: {v.rejectionReason}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {v.status === "published" && (
            <Link href={`/vehicles/${v.slug}`} className="underline underline-offset-4 hover:text-white">
              View
            </Link>
          )}
          {v.status !== "sold" && (
            <Link href={`/account/listings/${v.slug}/edit`} className="underline underline-offset-4 hover:text-white">
              Edit
            </Link>
          )}
          {v.status === "published" && (
            <form action={markSoldAction}>
              <input type="hidden" name="slug" value={v.slug} />
              <button className="underline underline-offset-4 hover:text-white">Mark as sold</button>
            </form>
          )}
          <form action={deleteListingAction}>
            <input type="hidden" name="slug" value={v.slug} />
            <details>
              <summary className="cursor-pointer list-none text-mist hover:text-white">Delete…</summary>
              <button className="mt-2 rounded-full border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/10">Delete permanently</button>
            </details>
          </form>
        </div>
      </div>
    </li>
  );
}
