"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/Button";

/** If something unexpected breaks, visitors get a calm page with a way forward instead of a blank screen. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="container-luxe flex min-h-[70svh] flex-col justify-center pt-32">
      <p className="eyebrow text-mist">Something went wrong</p>
      <h1 className="mt-6 max-w-2xl font-display text-5xl leading-none sm:text-6xl">That didn&apos;t load properly.</h1>
      <p className="mt-6 max-w-md text-silver">It is usually a passing hiccup. Try again, or carry on from the home page.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className="rounded-full bg-white px-6 py-3.5 text-[0.8125rem] font-semibold text-ink transition-all hover:bg-silver active:scale-[0.98]">
          Try again
        </button>
        <ButtonLink href="/" variant="outline">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
