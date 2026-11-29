import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { validateExportSearch } from "@/lib/task-search";
import { useStore } from "@/lib/store";
import { TaskSkeleton } from "@/components/shell/TaskSkeleton";
import { TaskModal } from "@/components/shell/TaskModal";
import { ExportScreen } from "@/components/export/ExportScreen";

export const Route = createFileRoute("/export")({
  validateSearch: validateExportSearch,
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
  pendingComponent: Pending,
});

function Pending() {
  return <TaskSkeleton label="Export note" cols={2} />;
}

function Page() {
  const { format } = Route.useSearch();
  const hydrated = useStore((s) => s.hydrated);
  const setExportFormat = useStore((s) => s.setExportFormat);
  useEffect(() => {
    if (format && hydrated) setExportFormat(format);
  }, [format, hydrated, setExportFormat]);
  const go = useNavigate();
  return (
    <TaskModal label="Export note" maxH="min(820px, calc(100vh - 48px))">
      <ExportScreen onClose={() => go({ to: "/journal" })} />
    </TaskModal>
  );
}
