import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PlaceholderCard } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal · StellarIndex" },
      { name: "description", content: "Your sessions, gear and notes" },
      { property: "og:title", content: "Journal · StellarIndex" },
      { property: "og:description", content: "Your sessions, gear and notes" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader title="Journal" subline="Your sessions, gear and notes" />
      <PlaceholderCard />
    </>
  );
}
