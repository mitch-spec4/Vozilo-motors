"use server";

import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin/session";
import { eraseSubscriber } from "@/lib/newsletter";

export async function deleteSubscriberAction(fd: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const email = typeof fd.get("email") === "string" ? (fd.get("email") as string) : "";
  if (email) await eraseSubscriber(email);
  redirect("/admin/subscribers");
}
