"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, endSession, isAdmin, startSession, verifyPassword } from "@/lib/admin/session";
import { clientIp, rateLimit } from "@/lib/forms/ratelimit";
import { deleteEnquiry, isValidPathname } from "@/lib/forms/store";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) return { error: "The admin inbox has not been configured yet." };

  const ip = clientIp(await headers());
  const limit = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.ok) return { error: "Too many attempts. Please wait a few minutes and try again." };

  const password = formData.get("password");
  if (typeof password !== "string" || !verifyPassword(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "That password is not correct." };
  }
  await startSession();
  redirect("/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin");
}

export async function deleteEnquiryAction(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const pathname = formData.get("pathname");
  if (typeof pathname === "string" && isValidPathname(pathname)) {
    await deleteEnquiry(pathname);
    revalidatePath("/admin");
  }
}
