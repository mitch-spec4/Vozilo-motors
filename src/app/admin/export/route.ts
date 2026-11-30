import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/session";
import { listEnquiries } from "@/lib/forms/store";

/** Spreadsheet formulas in user-supplied text are neutralised so opening the CSV can never run them. */
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

export async function GET() {
  if (!(await isAdmin())) return new NextResponse("Not authorised", { status: 401 });

  const items = await listEnquiries(1000);
  const columns = [...new Set(items.flatMap((i) => i.fields.map((f) => f.label)))];
  const header = ["Reference", "Received (UTC)", "Form", "Vehicle", "Delivery", "Email", ...columns];
  const rows = items.map((i) => {
    const byLabel = new Map(i.fields.map((f) => [f.label, f.value]));
    return [i.id, i.receivedAt, i.label, i.vehicle?.title ?? "", i.mode, i.email, ...columns.map((c) => byLabel.get(c) ?? "")];
  });
  const csv = [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");

  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="vozilo-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
