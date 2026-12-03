"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Plus, X } from "lucide-react";
import { resizeImage, uploadPhoto } from "@/lib/resizeImage";
import type { TeamMember } from "@/lib/settings/site";

const MAX_MEMBERS = 24;
const fieldClass = "w-full rounded-lg border border-white/10 bg-ink px-3 py-2 text-sm text-white placeholder:text-mist focus:border-white/50 focus:outline-none";

/** List editor for "Meet the team": add, edit and remove members, each with its own photo upload. */
export function TeamEditor({ initial }: { initial: TeamMember[] }) {
  const [members, setMembers] = useState<TeamMember[]>(initial);
  const [busy, setBusy] = useState<number | null>(null);

  function update(i: number, patch: Partial<TeamMember>) {
    setMembers((cur) => cur.map((m, j) => (j === i ? { ...m, ...patch } : m)));
  }
  function remove(i: number) {
    setMembers((cur) => cur.filter((_, j) => j !== i));
  }
  function add() {
    setMembers((cur) => (cur.length >= MAX_MEMBERS ? cur : [...cur, { name: "", title: "", bio: "", photoUrl: null }]));
  }
  async function onPhoto(i: number, file: File | undefined) {
    if (!file) return;
    setBusy(i);
    try {
      update(i, { photoUrl: await uploadPhoto(await resizeImage(file)) });
    } catch {
      // Keep the member's existing photo; they can try the upload again.
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      <input type="hidden" name="team" value={JSON.stringify(members)} />
      <div className="space-y-4">
        {members.map((m, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-white/10 bg-ink p-4 sm:grid-cols-[5rem_1fr_auto]">
            <div className="flex flex-col items-center gap-2">
              <div className="relative size-20 overflow-hidden rounded-full bg-charcoal">
                {m.photoUrl ? (
                  <Image src={m.photoUrl} alt="" fill sizes="80px" className="object-cover" />
                ) : (
                  <div className="grid size-full place-items-center font-display text-2xl text-mist">{m.name.trim().charAt(0).toUpperCase() || "?"}</div>
                )}
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1 text-[0.6875rem] font-semibold text-silver hover:text-white">
                {busy === i ? <Loader2 aria-hidden className="size-3.5 animate-spin" /> : <ImagePlus aria-hidden className="size-3.5" />}
                Photo
                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => void onPhoto(i, e.target.files?.[0])} />
              </label>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <input value={m.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="Name" aria-label={`Name for team member ${i + 1}`} className={fieldClass} />
              <input value={m.title} onChange={(e) => update(i, { title: e.target.value })} placeholder="Title" aria-label={`Title for team member ${i + 1}`} className={fieldClass} />
              <textarea
                value={m.bio}
                onChange={(e) => update(i, { bio: e.target.value })}
                placeholder="Short bio (optional)"
                aria-label={`Bio for team member ${i + 1}`}
                rows={2}
                className={`${fieldClass} min-h-16 resize-y sm:col-span-2`}
              />
            </div>
            <button
              type="button"
              onClick={() => remove(i)}
              aria-label={`Remove ${m.name || `team member ${i + 1}`}`}
              className="inline-flex size-9 shrink-0 items-center justify-center self-start rounded-full border border-white/15 text-silver hover:border-white hover:text-white"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
        ))}
      </div>
      {members.length === 0 && (
        <p className="text-sm text-mist">No team members yet. Add one below — the section stays hidden on the About page until you do.</p>
      )}
      {members.length < MAX_MEMBERS && (
        <button type="button" onClick={add} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:border-white">
          <Plus aria-hidden className="size-4" /> Add team member
        </button>
      )}
    </div>
  );
}
