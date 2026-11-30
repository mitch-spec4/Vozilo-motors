"use server";

import { randomBytes } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin/session";
import { hashPassword } from "@/lib/accounts/password";
import { eraseUserAndData, setPasswordHash } from "@/lib/accounts/store";

export type ResetState = { temp?: string; error?: string };

/** Sets a random temporary password and shows it once. The member should change it after signing in. */
export async function resetPasswordAction(_prev: ResetState, fd: FormData): Promise<ResetState> {
  if (!(await isAdmin())) redirect("/admin");
  const id = typeof fd.get("id") === "string" ? (fd.get("id") as string) : "";
  const temp = randomBytes(9).toString("base64url");
  const ok = await setPasswordHash(id, await hashPassword(temp));
  return ok ? { temp } : { error: "That member was not found." };
}

export async function deleteUserAction(fd: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = typeof fd.get("id") === "string" ? (fd.get("id") as string) : "";
  await eraseUserAndData(id);
  updateTag("stock");
  redirect("/admin/users");
}
