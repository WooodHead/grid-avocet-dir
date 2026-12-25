import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  loader: async () => {
    const m = await loadMessages("en");
    return { m };
  },
  head: ({ loaderData }) => {
    const m = loaderData?.m;
    return buildNoImageSeoHead({
      origin: PROD_ORIGIN,
      pathname: "/",
      locale: "en",
      title: m?.metaTitle || "GridAvocet · 2026 No-Code Apps, Internal Tools & Forms Pricing",
      description: m?.metaDesc || "Compare verified 2026 no-code app builders, internal tools, client portals, spreadsheet databases, and form builders.",
    });
  },
  component: HomePage,
});

function HomePage() {
  const { m } = Route.useLoaderData();
  return (
    <SiteShell locale="en" barePath="/" m={m}>
      <DirectoryView locale="en" m={m} />
    </SiteShell>
  );
}
