import type { Metadata } from "next";
import { PageFrame, PageHero } from "@/components/seo/page-frame";
import { siteConfig } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy",
  description: "How Resflow handles analytics and contact information on resflow.in.",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        description="This marketing site collects as little as we can. Here is what that means."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy", href: "/privacy" },
        ]}
      />
      <div className="mx-auto max-w-2xl space-y-4 px-6 pb-24 text-sm leading-relaxed text-zinc-400">
        <p>
          If you email us, we use that message only to reply and run the project. We do not sell
          contact lists.
        </p>
        <p>
          If analytics are enabled, we may use Google Analytics or Tag Manager to see which pages
          are read. You can block that with standard browser controls.
        </p>
        <p>
          Questions:{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-zinc-200 underline-offset-4 hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </PageFrame>
  );
}
