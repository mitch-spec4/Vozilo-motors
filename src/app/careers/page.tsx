import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { scenes } from "@/data/vehicles";
import { business } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Notice, Tag } from "@/components/ui/Notice";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { careersFields } from "@/lib/forms/definitions";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Vozilo Motors Ltd, Kilimani, Nairobi: past vacancies and how to express interest.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Work with <em className="text-silver">Vozilo Motors</em>
          </>
        }
        intro="Vozilo Motors Ltd occasionally advertises vacancies. Past postings are shown below, and you can tell the team what you are interested in."
        image={scenes.harrier}
        imageAlt="Toyota Harrier from a Vozilo Motors listing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Vacancies" title="Current openings" />
            <Notice className="mt-10" title="No open vacancies listed">
              No vacancy is open on the existing Vozilo Motors website. The most recent posting is shown below for reference only; its
              deadline has passed.
            </Notice>

            <article className="mt-10 rounded-[1.5rem] border border-white/10 bg-charcoal p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-3xl">Project Supervisor</h3>
                <Tag>Closed · 14 October 2023</Tag>
              </div>
              <p className="mt-5 leading-relaxed text-silver">
                Vozilo Motors Limited seeks a self-directed Project Supervisor with a passion delivery of tasks, collaboration, and creative
                problem-solving skills. The Supervisor will actively contribute to meaningful projects and work closely with the senior leadership.
              </p>
              <h4 className="eyebrow mt-8 text-mist">Duties and responsibilities</h4>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-silver">
                <li>Lead and motivate project staff sufficient to effectively supervise the completion of the project&apos;s activities and objectives within established timeframes.</li>
                <li>Prioritize among multiple demands for human and fiscal resources sufficient to administer and align these resources to accomplish the project&apos;s goals and objectives.</li>
                <li>Comprehend the complex interrelationships between ongoing programs and project activities, and between knowledge, information and data.</li>
              </ul>
              <h4 className="eyebrow mt-8 text-mist">Requirements</h4>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-silver">
                <li>A Degree or Diploma in either Civil Engineering or Water engineering or related subjects</li>
                <li>Excellent analytical and problem-solving skills</li>
                <li>Ability to work well in teams</li>
                <li>Strong work ethic and attention to detail</li>
              </ul>
              <p className="mt-8 text-sm text-mist">
                Applications were to be sent to{" "}
                <a className="underline underline-offset-4 hover:text-white" href={`mailto:${business.email}`}>
                  {business.email}
                </a>{" "}
                by 14 October 2023. Only shortlisted candidates would be contacted.
              </p>
            </article>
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
