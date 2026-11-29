import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PlaceholderCard } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community · StellarIndex" },
      { name: "description", content: "Observers, reports and events near you" },
      { property: "og:title", content: "Community · StellarIndex" },
      { property: "og:description", content: "Observers, reports and events near you" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader title="Community" subline="Observers, reports and events near you" />
      <PlaceholderCard />
    </>
  );
}
