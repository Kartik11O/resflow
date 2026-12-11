import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";
import { nap, napAddressLine } from "@/lib/nap";
import { PageJsonLd } from "@/components/seo/json-ld";
import { NapCard, NapCitationGuide } from "@/components/seo/nap-listing";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Resflow",
  absoluteTitle: true,
  description:
    "Contact Resflow in New Delhi, India. Official NAP: Resflow, New Delhi, Delhi, India. Email resflow.design@gmail.com.",
  path: "/contact",
  keywords: [
    "Resflow contact",
    "Resflow New Delhi",
    "Resflow address",
    "Resflow NAP",
    "Resflow India",
    "hire Resflow",
    "resflow.design@gmail.com",
  ],
});

export default function ContactPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/contact"
        name="Contact Resflow"
        description={`Official Resflow NAP: ${nap.name}, ${napAddressLine()}. Email ${nap.email}.`}
        type="ContactPage"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="Get in touch"
        title="Let's talk."
        description="Have a brief, a half-formed idea, or an existing site that needs a rebuild? We typically reply within one business day."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <div className="mx-auto w-full max-w-6xl space-y-14 px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <a
          href={`mailto:${siteConfig.email}`}
          className="font-display text-2xl text-white underline decoration-zinc-700 underline-offset-8 hover:decoration-zinc-400 sm:text-4xl"
        >
          {siteConfig.email}
        </a>
        <p className="mt-4 text-sm text-zinc-500">
          {siteConfig.available ? "Open for new projects." : "Currently booked."}
        </p>

        <NapCard />
        <NapCitationGuide />
      </div>
      <ContactCta title="Ready to start?" />
    </PageFrame>
  );
}
