import "server-only";
import { backend, getJson, putJson, readAllJson, remove } from "@/lib/storage";
import { seedVehicles } from "./seed";
import type { Vehicle } from "./types";

const PREFIX = "stock/";
const MARKER = "meta/stock-initialised.json";

export const slugPattern = /^[a-z0-9][a-z0-9-]{2,100}$/;

/** True when listings can be created and edited (a storage backend exists). */
export const stockEditable = () => backend() !== "none";

export async function isInitialised() {
  return backend() !== "none" && Boolean(await getJson(MARKER));
}

/**
 * All listings, any status. Until the original snapshot has been imported from the admin, the built-in
 * snapshot is served read-only so the site is never empty.
 */
export async function readAllStock(): Promise<Vehicle[]> {
  if (!(await isInitialised())) return seedVehicles;
  return readAllJson<Vehicle>(PREFIX, 2000);
}

export async function readStock(slug: string): Promise<Vehicle | null> {
  if (!slugPattern.test(slug)) return null;
  if (!(await isInitialised())) return seedVehicles.find((v) => v.slug === slug) ?? null;
  return getJson<Vehicle>(`${PREFIX}${slug}.json`);
}

export async function writeStock(v: Vehicle) {
  if (!slugPattern.test(v.slug)) throw new Error("Invalid listing id.");
  await putJson(`${PREFIX}${v.slug}.json`, v, { overwrite: true });
}

export async function deleteStock(slug: string) {
  if (!slugPattern.test(slug)) throw new Error("Invalid listing id.");
  await remove(`${PREFIX}${slug}.json`);
}

/** Copies the built-in snapshot into live storage once. Never overwrites an existing listing. */
export async function importSnapshot() {
  let added = 0;
  for (const v of seedVehicles) {
    try {
      await putJson(`${PREFIX}${v.slug}.json`, v, { overwrite: false });
      added++;
    } catch (err) {
      if (!(err instanceof Error && err.name === "AlreadyExistsError")) throw err;
    }
  }
  await putJson(MARKER, { at: new Date().toISOString(), count: seedVehicles.length }, { overwrite: true });
  return { added, skipped: seedVehicles.length - added };
}
