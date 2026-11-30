"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin/session";
import { importSnapshot, readStock } from "@/lib/stock/store";
import { createListing, eraseListing, setStatus, updateListing } from "@/lib/stock/service";
import { echoValues, parseListing } from "@/lib/stock/validate";
import type { ListingStatus } from "@/lib/stock/types";
import type { ListingState } from "@/components/stock/ListingForm";

const STATUSES: ListingStatus[] = ["pending", "published", "rejected", "sold"];
const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string).trim() : "");

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

/** Creates (slug = null) or edits any listing as the owner. */
export async function adminSaveListingAction(slug: string | null, _prev: ListingState, fd: FormData): Promise<ListingState> {
  await requireAdmin();
  const { fields, errors } = parseListing(fd, { admin: true, ownerKey: "vozilo" });
  if (!fields) return { errors, values: echoValues(fd), nonce: Date.now() };

  const status = STATUSES.includes(str(fd, "status") as ListingStatus) ? (str(fd, "status") as ListingStatus) : "published";
  const patch = {
    status,
    featured: fd.get("featured") === "on",
    importOffer: fd.get("importOffer") === "on",
    rejectionReason: status === "rejected" ? str(fd, "rejectionReason").slice(0, 300) || undefined : undefined,
  };

  if (slug) {
    const existing = await readStock(slug);
    if (!existing) return { message: "That listing could not be found." };
    await updateListing(existing, fields, patch);
  } else {
    await createListing(fields, { source: "vozilo", ...patch });
  }
  updateTag("stock");
  redirect("/admin/stock?saved=1");
}

export async function setStatusAction(fd: FormData) {
  await requireAdmin();
  const status = str(fd, "status") as ListingStatus;
  if (STATUSES.includes(status)) {
    await setStatus(str(fd, "slug"), status, status === "rejected" ? { rejectionReason: str(fd, "reason").slice(0, 300) || undefined } : {});
    updateTag("stock");
  }
  redirect("/admin/stock");
}

export async function deleteStockAction(fd: FormData) {
  await requireAdmin();
  await eraseListing(str(fd, "slug"));
  updateTag("stock");
  redirect("/admin/stock");
}

export async function importSnapshotAction() {
  await requireAdmin();
  await importSnapshot();
  updateTag("stock");
  redirect("/admin/stock?imported=1");
}
