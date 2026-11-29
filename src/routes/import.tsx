import { createFileRoute } from "@tanstack/react-router";
import { TaskScreen } from "@/components/shell/PageHeader";

export const Route = createFileRoute("/import")({
  head: () => ({
    meta: [
      { title: "Import images · StellarIndex" },
      { name: "description", content: "4 files · read and solved on this device" },
      { property: "og:title", content: "Import images · StellarIndex" },
      { property: "og:description", content: "4 files · read and solved on this device" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <TaskScreen
      title="Import images"
      subline="4 files · read and solved on this device"
      back="/journal"
    />
  );
}
