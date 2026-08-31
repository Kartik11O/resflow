import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { env } from "@/lib/site-env";

export function SiteAnalytics() {
  if (!env.isAnalyticsEnabled) return null;

  return (
    <>
      {env.gtmId ? <GoogleTagManager gtmId={env.gtmId} /> : null}
      {env.gaId ? <GoogleAnalytics gaId={env.gaId} /> : null}
    </>
  );
}
