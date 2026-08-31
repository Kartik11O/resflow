import type { Metadata } from "next";
import { faqs } from "@/lib/data";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "FAQ — Wix, Next.js & SEO",
  description:
    "Answers from Resflow: Wix vs custom code, what a Wix project includes, launch timelines, SEO, and migrations.",
  path: "/faq",
  keywords: ["Wix vs Next.js", "Wix website cost time", "website SEO included"],
});

export default function FaqPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/faq"
        name="FAQ — Wix, Next.js & SEO"
        description="Common questions about Resflow, Wix, Next.js, timelines, and SEO."
        type="FAQPage"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
        extras={[
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="FAQ"
        title="Common questions"
        description="Wix or custom code, what is included, how long launch takes, and how we handle SEO."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <div className="mx-auto w-full max-w-3xl space-y-4 px-6 pb-8 lg:px-8">
        {faqs.map((faq) => (
          <article key={faq.question} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-6`}>
            <h2 className="text-base font-medium text-white">{faq.question}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
          </article>
        ))}
      </div>
      <ContactCta />
    </PageFrame>
  );
}
