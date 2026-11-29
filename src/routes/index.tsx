import { createFileRoute } from "@tanstack/react-router";
import { nightHeader } from "@/lib/stellarindex-logic";
import { PageHeader, PlaceholderCard } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sky · StellarIndex" },
      { name: "description", content: "Plan tonight's observing: moon, clouds, darkness and targets." },
      { property: "og:title", content: "Sky · StellarIndex" },
      { property: "og:description", content: "Plan tonight's observing: moon, clouds, darkness and targets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sky,
});

function Sky() {
  const h = nightHeader("2026-11-28");
  return (
    <>
      <PageHeader title="Sky" subline={`${h.label} ${h.title}${h.note}`} />
      <PlaceholderCard />
    </>
  );
}
