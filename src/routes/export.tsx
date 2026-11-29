import { createFileRoute } from "@tanstack/react-router";
import { TaskScreen } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/export")({
  head: () => ({
    meta: [
      { title: "Export · StellarIndex" },
      { name: "description", content: "PDF, Markdown, JPG or a Reddit post" },
      { property: "og:title", content: "Export · StellarIndex" },
      { property: "og:description", content: "PDF, Markdown, JPG or a Reddit post" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <TaskScreen title="Export" subline="PDF, Markdown, JPG or a Reddit post" back="/journal" />
  );
}
