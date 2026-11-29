import { createFileRoute } from "@tanstack/react-router";
import { PlansScreen } from "@/components/plans/PlansScreen";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans · StellarIndex" },
      {
        name: "description",
        content:
          "Your journal, gear and sessions are free forever. Plus pays for the parts that run on our servers.",
      },
      { property: "og:title", content: "Plans · StellarIndex" },
      {
        property: "og:description",
        content:
          "Your journal, gear and sessions are free forever. Plus pays for the parts that run on our servers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PlansScreen />;
}
