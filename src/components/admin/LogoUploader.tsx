"use client";

import { useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { resizeImage, uploadPhoto } from "@/lib/resizeImage";
import { Logo } from "@/components/layout/Logo";

/** Uploads a logo image and previews it with the real header/footer mark, so what's saved is what visitors see. */
export function LogoUploader({ initial }: { initial: string | null }) {
  const [logoUrl, setLogoUrl] = useState(initial ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      setLogoUrl(await uploadPhoto(await resizeImage(file)));
    } catch (x) {
      setError(x instanceof Error ? x.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <input type="hidden" name="logoUrl" value={logoUrl} />
      <div className="flex flex-wrap items-center gap-4">
        <div className="rounded-xl border border-white/10 bg-ink px-5 py-4">
          <Logo logoUrl={logoUrl || null} />
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:border-white">
          {busy ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <ImagePlus aria-hidden className="size-4" />}
          {logoUrl ? "Replace logo" : "Upload logo"}
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(ev) => void onFile(ev.target.files?.[0])} />
        </label>
        {logoUrl && (
          <button
            type="button"
            onClick={() => setLogoUrl("")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-silver hover:border-white hover:text-white"
          >
            <X aria-hidden className="size-3.5" /> Use the default mark
          </button>
        )}
      </div>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
      <p className="mt-2 text-xs text-mist">A square or near-square image works best. Nothing is saved until you click Save branding.</p>
    </div>
  );
}
