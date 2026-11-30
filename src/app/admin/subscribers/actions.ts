"use server";

import { redirect } from "next/navigation";
import { requirePerm } from "@/lib/admin/session";
import { audit } from "@/lib/audit";
import { eraseSubscriber } from "@/lib/newsletter";

export async function deleteSubscriberAction(fd: FormData) {
  const admin = await requirePerm("content");
  const email = typeof fd.get("email") === "string" ? (fd.get("email") as string) : "";
  if (email) {
    await eraseSubscriber(email);
    await audit(admin, "Deleted subscriber", email);
  }
  redirect("/admin/subscribers");
}
