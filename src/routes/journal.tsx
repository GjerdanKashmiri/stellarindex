import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { validateJournalSearch } from "@/lib/journal-search";
import { useStore } from "@/lib/store";
import { JournalScreen } from "@/components/journal/JournalScreen";

export const Route = createFileRoute("/journal")({
  validateSearch: validateJournalSearch,
  head: () => ({
    meta: [
      { title: "Journal · StellarIndex" },
      { name: "description", content: "Your sessions, rigs and observing notes" },
      { property: "og:title", content: "Journal · StellarIndex" },
      { property: "og:description", content: "Your sessions, rigs and observing notes" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { sessions = false, tab = "gear", rig } = Route.useSearch();
  const navigate = Route.useNavigate();
  const hydrated = useStore((s) => s.hydrated);
  const addToSession = useStore((s) => s.addToSession);
  useEffect(() => {
    if (rig && hydrated) addToSession(rig);
  }, [rig, hydrated, addToSession]);
  return (
    <JournalScreen
      sessionsOpen={sessions}
      setSessionsOpen={(on) =>
        navigate({
          to: ".",
          search: (p) => {
            const { sessions: _s, ...rest } = p;
            return on ? { ...rest, sessions: true as const } : rest;
          },
          replace: true,
        })
      }
      tab={tab}
      setTab={(t) => navigate({ to: ".", search: (p) => ({ ...p, tab: t }), replace: true })}
    />
  );
}
