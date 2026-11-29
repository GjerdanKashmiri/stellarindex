import { createFileRoute } from "@tanstack/react-router";
import { TaskScreen } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans · StellarIndex" },
      { name: "description", content: "Free, Plus, clubs and shops" },
      { property: "og:title", content: "Plans · StellarIndex" },
      { property: "og:description", content: "Free, Plus, clubs and shops" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <TaskScreen title="Plans" subline="Free, Plus, clubs and shops" back="/" />;
}
