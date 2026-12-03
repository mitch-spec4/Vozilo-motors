"use client";

import { useState } from "react";
import type { FieldConfig } from "@/lib/forms/types";
import type { Mode } from "@/lib/payments/mpesa";
import { EnquiryForm } from "./EnquiryForm";
import { SaleListingPayment } from "./SaleListingPayment";

/** The sale-on-behalf submission, immediately followed by the one-time vehicle review & listing fee. */
export function SaleListingFlow({ fields, fee, mode }: { fields: FieldConfig[]; fee: number; mode: Mode }) {
  const [leadId, setLeadId] = useState<string | null>(null);
  return (
    <>
      <EnquiryForm kind="sale" tone="light" subject="Sale on behalf — vehicle submission" fields={fields} submitLabel="Submit vehicle details" photos onSubmitted={setLeadId} />
      {leadId && <SaleListingPayment leadId={leadId} fee={fee} mode={mode} />}
    </>
  );
}
