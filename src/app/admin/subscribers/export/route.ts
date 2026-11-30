import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/session";
import { listSubscribers } from "@/lib/newsletter";

const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

/** Only confirmed subscribers are exported: these are the only addresses that may be emailed. */
export async function GET() {
  if (!(await isAdmin())) return new NextResponse("Not authorised", { status: 401 });
  const rows = (await listSubscribers()).filter((s) => s.status === "confirmed");
  const csv = [["Email", "Signed up", "Confirmed"], ...rows.map((s) => [s.email, s.createdAt, s.confirmedAt ?? ""])].map((r) => r.map(cell).join(",")).join("\r\n");
  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="vozilo-subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
