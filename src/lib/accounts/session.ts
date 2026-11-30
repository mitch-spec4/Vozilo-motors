import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { backend } from "@/lib/storage";
import { getUserById, type User } from "./store";

/**
 * Signed, HttpOnly session cookie for dealer and seller accounts (separate from the owner's admin cookie).
 * Uses SESSION_SECRET; the HMAC is prefixed so an admin cookie can never be replayed as a user cookie.
 */
const COOKIE = "vz_user";
const TTL = 14 * 24 * 60 * 60;

const secret = () => process.env.SESSION_SECRET ?? "";
const mac = (id: string, exp: string) => createHmac("sha256", secret()).update(`user:${id}.${exp}`).digest("hex");

/** Accounts need storage and a signing secret. */
export function accountsEnabled() {
  return backend() !== "none" && secret().length >= 32;
}

export async function startUserSession(id: string) {
  const exp = String(Math.floor(Date.now() / 1000) + TTL);
  (await cookies()).set(COOKIE, `${id}.${exp}.${mac(id, exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL,
  });
}

export async function endUserSession() {
  (await cookies()).delete({ name: COOKIE, path: "/" });
}

export async function currentUserId(): Promise<string | null> {
  if (!accountsEnabled()) return null;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  await connection(); // the expiry check reads the clock, so it must run at request time
  const [id, exp, sig] = value.split(".");
  if (!id || !exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now() / 1000) return null;
  const expected = Buffer.from(mac(id, exp));
  const actual = Buffer.from(sig);
  return expected.length === actual.length && timingSafeEqual(expected, actual) ? id : null;
}

export async function currentUser(): Promise<User | null> {
  const id = await currentUserId();
  return id ? getUserById(id) : null;
}
