"use client";

import { createContext, useContext } from "react";
import type { BusinessSettings } from "@/lib/settings/site";
import { business as defaultBusiness } from "@/lib/site";

const BusinessContext = createContext<BusinessSettings>({ ...defaultBusiness, addressLines: [...defaultBusiness.addressLines], openingHours: "" });

/** Makes the admin-edited business details (phone, WhatsApp, name, address…) available to client components. */
export function BusinessProvider({ business, children }: { business: BusinessSettings; children: React.ReactNode }) {
  return <BusinessContext.Provider value={business}>{children}</BusinessContext.Provider>;
}

export const useBusiness = () => useContext(BusinessContext);
