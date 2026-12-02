import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { scenes } from "@/data/vehicles";
import { business } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Notice } from "@/components/ui/Notice";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { careersFields } from "@/lib/forms/definitions";

export const metadata: Metadata = {
  title: "Careers",
  description: `Careers at ${business.legalName}: current vacancies and how to express interest.`,
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Work with <em className="text-silver">{business.name}</em>
          </>
        }
        intro={`${business.legalName} occasionally advertises vacancies. Tell the team what you are interested in, even without an open role.`}
        image={scenes.harrier}
        imageAlt=""
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Vacancies" title="Current openings" />
            <Notice className="mt-10" title="No open vacancies right now">
              There is nothing open at the moment. Tell us what you&apos;re interested in and we&apos;ll keep your details on file.
            </Notice>
          </div>

          <aside id="interest" className="scroll-mt-28">
            <div className="rounded-[1.5rem] border border-white/10 bg-charcoal p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-display text-3xl">Express your interest</h2>
              <p className="mt-2 text-sm text-mist">
                Tell us about yourself. To send a CV, email{" "}
                <a className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-white" href={`mailto:${business.email}?subject=Careers`}>
                  <Mail aria-hidden className="size-3" /> {business.email}
                </a>
                .
              </p>
              <EnquiryForm kind="careers" subject="Careers enquiry" fields={careersFields} submitLabel="Send" className="mt-6" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
