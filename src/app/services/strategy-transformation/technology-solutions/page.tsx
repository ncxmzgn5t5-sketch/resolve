import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Solutions",
  description:
    "Resolve Advisory builds workflow automation, systems integration with LHDN MyInvois, AI-enabled tools and dashboards for Malaysian SMEs and GLCs.",
};

const offerings = [
  "Workflow automation for approvals, purchase requests and onboarding that now run through email and spreadsheets.",
  "Systems integration, including submission to LHDN MyInvois, between your accounting, billing, CRM and e-commerce systems.",
  "AI-enabled internal tools, such as an assistant that searches your company documents or drafts routine replies for your staff.",
  "Management dashboards and reporting fed from the systems you already run.",
  "Custom web and mobile applications, scoped after a short paid discovery.",
];

const outcomes = [
  "Fewer hours spent retyping data between systems",
  "Month-end reports that no longer need assembling by hand",
  "E-invoices submitted to LHDN MyInvois from the system that raised them",
  "A written scope your team has agreed before any build starts",
];

export default function TechnologySolutionsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
      <section className="grid gap-8 rounded-[2rem] border border-stone-200 bg-white px-6 py-10 shadow-[0_16px_40px_rgba(77,63,47,0.08)] sm:px-8">
        <p className="eyebrow text-[color:var(--text-muted)]">Services / Strategy & Transformation / Technology Solutions</p>
        <h1 className="section-title max-w-3xl">
          Software for the work your team repeats.
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-[color:var(--text-body)]">
          If your staff retype the same data between spreadsheets, accounting
          software and inboxes, that is work software should do. Resolve designs
          and builds workflow automation, system integrations and AI-enabled
          tools for Malaysian SMEs and GLCs. The scope is agreed before we
          build.
        </p>
        <div>
          <Link href="/services/strategy-transformation" className="btn-secondary">
            Back to Strategy & Transformation
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[color:var(--surface-card)] p-7">
          <h2 className="text-2xl font-semibold text-[color:var(--text-strong)]">Value Proposition</h2>
          <p className="mt-4 text-base leading-7 text-[color:var(--text-body)]">
            Your business already pays for accounting, billing and CRM systems,
            and your staff fill the gaps between them by hand. We connect those
            systems, automate the repeated steps and add AI where it saves
            reading or drafting time. Each project starts with one process, so
            you see the result before committing to more.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[color:var(--surface-card)] p-7">
          <h2 className="text-2xl font-semibold text-[color:var(--text-strong)]">Example Outcome</h2>
          <p className="mt-4 text-base leading-7 text-[color:var(--text-body)]">
            An illustration, with no client behind it. A Malaysian SME raises
            invoices in its accounting software and chases approvals by email.
            We connect the two. Invoices go to LHDN MyInvois from the system
            that raised them, approvals run through one workflow, and the
            finance team stops retyping figures.
          </p>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[color:var(--surface-card)] p-7">
          <h2 className="text-2xl font-semibold text-[color:var(--text-strong)]">Key Offerings</h2>
          <div className="mt-5 grid gap-4">
            {offerings.map((offering) => (
              <div
                key={offering}
                className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(255,255,255,0.72)] px-4 py-4 text-base leading-7 text-[color:var(--text-body)]"
              >
                {offering}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[color:var(--surface-card)] p-7">
          <h2 className="text-2xl font-semibold text-[color:var(--text-strong)]">What This Can Deliver</h2>
          <div className="mt-5 grid gap-4">
            {outcomes.map((outcome) => (
              <div
                key={outcome}
                className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(255,255,255,0.72)] px-4 py-4 text-base leading-7 text-[color:var(--text-body)]"
              >
                {outcome}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-[1.75rem] border border-[var(--border-soft)] bg-[color:var(--surface-card)] p-7">
        <p className="max-w-3xl text-base leading-7 text-[color:var(--text-body)]">
          The work is delivered by Azril Akmal, who has over 10 years in digital
          transformation and core systems replacement and integration, and
          Kelvin Thean Khai Wyon, who has over 10 years in software development,
          systems integration and process automation.
        </p>
        <div className="mt-5">
          <Link href="/leaders" className="btn-secondary">
            See their profiles
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-[2rem] bg-[color:var(--surface-dark)] px-6 py-10 text-stone-50 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <h2 className="section-title !text-white">
              Got one process that takes your team too long?
            </h2>
            <p className="mt-4 text-lg leading-8 text-stone-300">
              Tell us what it is and who touches it. We will reply with a view
              on whether software would fix it.
            </p>
          </div>
          <div>
            <Link href="/contact" className="btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
