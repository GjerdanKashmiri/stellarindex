import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { TaskModal } from "@/components/shell/TaskModal";
import { ExportScreen } from "@/components/export/ExportScreen";

export const Route = createFileRoute("/export")({
  head: () => ({
    meta: [
      { title: "Export note · StellarIndex" },
      {
        name: "description",
        content: "Export your observing note as PDF, Markdown, JPG or a Reddit post",
      },
      { property: "og:title", content: "Export note · StellarIndex" },
      {
        property: "og:description",
        content: "Export your observing note as PDF, Markdown, JPG or a Reddit post",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const go = useNavigate();
  return (
    <TaskModal label="Export note" maxH="min(820px, calc(100vh - 48px))">
      <ExportScreen onClose={() => go({ to: "/journal" })} />
    </TaskModal>
  );
}
