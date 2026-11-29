import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { validateImportSearch } from "@/lib/task-search";
import { useStore } from "@/lib/store";
import { TaskModal } from "@/components/shell/TaskModal";
import { ImportScreen } from "@/components/import/ImportScreen";
import { TaskSkeleton } from "@/components/shell/TaskSkeleton";

export const Route = createFileRoute("/import")({
  validateSearch: validateImportSearch,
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
  pendingComponent: Pending,
});

function Pending() {
  return <TaskSkeleton label="Import images" cols={3} />;
}

function Page() {
  const { file, tab = "result" } = Route.useSearch();
  const nav = Route.useNavigate();
  const go = useNavigate();
  const setImports = useStore((s) => s.setImports);
  const showToast = useStore((s) => s.showToast);
  useEffect(() => {
    if (file !== undefined && file !== useStore.getState().imports.file) setImports({ file }, true);
  }, [file, setImports]);
  return (
    <TaskModal label="Import images">
      <ImportScreen
        tab={tab}
        setTab={(t) => nav({ to: ".", search: (p) => ({ ...p, tab: t }), replace: true })}
        setFileParam={(f) => nav({ to: ".", search: (p) => ({ ...p, file: f }), replace: true })}
        onClose={() => go({ to: "/journal" })}
        onAdd={() => {
          showToast("M45 added to tonight’s note", 2600);
          go({ to: "/journal" });
        }}
      />
    </TaskModal>
  );
}
