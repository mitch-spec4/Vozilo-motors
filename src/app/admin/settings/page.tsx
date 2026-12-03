import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings/site";
import { AdminFrame, Banner, btnClass, fieldClass } from "../AdminFrame";
import { LogoUploader } from "@/components/admin/LogoUploader";
import { TeamEditor } from "@/components/admin/TeamEditor";
import { saveBrandingAction, saveBusinessAction, saveFaqsAction, saveHomepageAction, savePagesAction, saveSeoAction, saveTeamAction } from "./actions";

export const metadata: Metadata = { title: "Settings" };

const label = (text: string, htmlFor: string) => (
  <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-silver">
    {text}
  </label>
);
const textarea = "min-h-24 w-full rounded-xl border border-white/10 bg-ink px-3 py-2.5 text-sm text-white placeholder:text-mist focus:border-white/50 focus:outline-none";
const card = "rounded-[1.25rem] border border-white/10 bg-charcoal p-6 sm:p-8";

export default function SettingsPage({ searchParams }: PageProps<"/admin/settings">) {
  return (
    <AdminFrame perm="staff" active="settings" eyebrow="Settings" title="Website settings">
      <Content searchParams={searchParams} />
    </AdminFrame>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/settings">["searchParams"] }) {
  const sp = await searchParams;
  const s = await getSiteSettings();
  return (
    <div className="max-w-3xl space-y-10">
      {typeof sp.saved === "string" && <Banner>{sp.saved}</Banner>}
      {typeof sp.error === "string" && <Banner tone="bad">{sp.error}</Banner>}
      <p className="text-sm text-mist">
        Changes here appear on the live site within the hour, or immediately after the next deployment, whichever is sooner. Vehicles,
        leads, blog posts and reviews each have their own section elsewhere in Admin.
      </p>

      <form action={saveBusinessAction} className={card}>
        <h2 className="font-display text-2xl">Business &amp; contact</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            {label("Business name", "name")}
            <input id="name" name="name" defaultValue={s.business.name} className={fieldClass} required />
          </div>
          <div>
            {label("Legal name", "legalName")}
            <input id="legalName" name="legalName" defaultValue={s.business.legalName} className={fieldClass} />
          </div>
          <div className="sm:col-span-2">
            {label("Tagline", "tagline")}
            <input id="tagline" name="tagline" defaultValue={s.business.tagline} className={fieldClass} />
          </div>
          <div>
            {label("Phone (as shown)", "phoneDisplay")}
            <input id="phoneDisplay" name="phoneDisplay" defaultValue={s.business.phoneDisplay} className={fieldClass} placeholder="+254 7xx xxx xxx" />
          </div>
          <div>
            {label("WhatsApp number (digits only, with country code)", "whatsappNumber")}
            <input id="whatsappNumber" name="whatsappNumber" defaultValue={s.business.whatsappNumber} className={fieldClass} placeholder="2547xxxxxxxx" />
          </div>
          <div>
            {label("Email", "email")}
            <input id="email" name="email" type="email" defaultValue={s.business.email} className={fieldClass} />
          </div>
          <div>
            {label("Partnerships / dealer enquiries email", "partnershipsEmail")}
            <input id="partnershipsEmail" name="partnershipsEmail" type="email" defaultValue={s.business.partnershipsEmail} className={fieldClass} />
          </div>
          <div className="sm:col-span-2">
            {label("Address (one line per line)", "addressLines")}
            <textarea id="addressLines" name="addressLines" defaultValue={s.business.addressLines.join("\n")} className={textarea} rows={3} />
          </div>
          <div>
            {label("Google Maps link", "mapsUrl")}
            <input id="mapsUrl" name="mapsUrl" defaultValue={s.business.mapsUrl} className={fieldClass} />
          </div>
          <div>
            {label("Opening hours", "openingHours")}
            <input id="openingHours" name="openingHours" defaultValue={s.business.openingHours} className={fieldClass} placeholder="Mon–Sat, 8am–6pm" />
          </div>
          <div>
            {label("Facebook link (optional)", "facebookUrl")}
            <input id="facebookUrl" name="facebookUrl" defaultValue={s.business.facebookUrl} className={fieldClass} />
          </div>
          <div>
            {label("Instagram link (optional)", "instagramUrl")}
            <input id="instagramUrl" name="instagramUrl" defaultValue={s.business.instagramUrl} className={fieldClass} />
          </div>
        </div>
        <button className={`${btnClass} mt-6`}>Save business details</button>
      </form>

      <form action={saveBrandingAction} className={card}>
        <h2 className="font-display text-2xl">Branding</h2>
        <p className="mt-2 text-sm text-mist">Without an uploaded logo, the site uses its built-in mark.</p>
        <div className="mt-6">
          <LogoUploader initial={s.logoUrl} />
        </div>
        <button className={`${btnClass} mt-6`}>Save branding</button>
      </form>

      <form action={saveHomepageAction} className={card}>
        <h2 className="font-display text-2xl">Homepage</h2>
        <div className="mt-6 space-y-5">
          <div>
            {label("Headline", "headline")}
            <input id="headline" name="headline" defaultValue={s.homepage.headline} className={fieldClass} required />
          </div>
          <div>
            {label("Subheading", "subhead")}
            <textarea id="subhead" name="subhead" defaultValue={s.homepage.subhead} className={textarea} rows={2} />
          </div>
        </div>
        <button className={`${btnClass} mt-6`}>Save homepage</button>
      </form>

      <form action={savePagesAction} className={card}>
        <h2 className="font-display text-2xl">Pages</h2>
        <div className="mt-6 space-y-5">
          <div>
            {label("About page introduction", "aboutIntro")}
            <textarea id="aboutIntro" name="aboutIntro" defaultValue={s.about.intro} className={textarea} rows={3} />
          </div>
          <div>
            {label("Contact page introduction", "contactIntro")}
            <textarea id="contactIntro" name="contactIntro" defaultValue={s.contact.intro} className={textarea} rows={3} />
          </div>
        </div>
        <button className={`${btnClass} mt-6`}>Save pages</button>
      </form>

      <form action={saveFaqsAction} className={card}>
        <h2 className="font-display text-2xl">FAQs</h2>
        <p className="mt-2 text-sm text-mist">One per line, as <code className="rounded bg-white/10 px-1.5 py-0.5">Question | Answer</code>. Shown on the Contact page; leave empty to hide the section.</p>
        <textarea
          name="faqs"
          defaultValue={s.faqs.map((f) => `${f.q} | ${f.a}`).join("\n")}
          className={`${textarea} mt-4 min-h-40 font-mono text-xs`}
          placeholder="Do you offer financing? | Yes, through our bank asset finance partners — see the Finance page."
        />
        <button className={`${btnClass} mt-6`}>Save FAQs</button>
      </form>

      <form action={saveTeamAction} className={card}>
        <h2 className="font-display text-2xl">Team</h2>
        <p className="mt-2 text-sm text-mist">Shown in a &quot;Meet the team&quot; section on the About page. Leave empty to hide it.</p>
        <div className="mt-6">
          <TeamEditor initial={s.team} />
        </div>
        <button className={`${btnClass} mt-6`}>Save team</button>
      </form>

      <form action={saveSeoAction} className={card}>
        <h2 className="font-display text-2xl">SEO &amp; announcement</h2>
        <div className="mt-6 space-y-5">
          <div>
            {label("Search engine description", "seoDescription")}
            <textarea id="seoDescription" name="seoDescription" defaultValue={s.seoDescription} className={textarea} rows={2} maxLength={300} />
          </div>
          <div>
            {label("Announcement banner (optional — shown under the header)", "announcement")}
            <input id="announcement" name="announcement" defaultValue={s.announcement} className={fieldClass} maxLength={160} placeholder="Leave empty to hide" />
          </div>
        </div>
        <button className={`${btnClass} mt-6`}>Save</button>
      </form>
    </div>
  );
}
