"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const EVENT = "vz-toast";

/** Shows a short confirmation at the bottom of the screen, so every tap is acknowledged. */
export const toast = (message: string) => {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
};

export function Toaster() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 2200);
    };
    window.addEventListener(EVENT, show);
    return () => {
      window.removeEventListener(EVENT, show);
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 sm:bottom-8">
      {message && (
        <p key={message} className="rise flex items-center gap-2 rounded-full border border-white/15 bg-charcoal/95 px-4 py-2.5 text-sm text-white shadow-2xl backdrop-blur">
          <Check aria-hidden className="size-4" /> {message}
        </p>
      )}
    </div>
  );
}
