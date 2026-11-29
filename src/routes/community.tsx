import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { validateCommunitySearch } from "@/lib/community-search";
import { useStore } from "@/lib/store";
import { CommunityScreen } from "@/components/community/CommunityScreen";

export const Route = createFileRoute("/community")({
  validateSearch: validateCommunitySearch,
  head: () => ({
    meta: [
      { title: "Community · StellarIndex" },
      { name: "description", content: "Public sessions and events from observers like you" },
      { property: "og:title", content: "Community · StellarIndex" },
      { property: "og:description", content: "Public sessions and events from observers like you" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { tab = "featured", loc } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setLoc = useStore((s) => s.setLoc);
  useEffect(() => {
    if (loc) setLoc(loc);
  }, [loc, setLoc]);
  return (
    <CommunityScreen
      tab={tab}
      setTab={(t) => navigate({ to: ".", search: (p) => ({ ...p, tab: t }), replace: true })}
      setLocParam={(l) => navigate({ to: ".", search: (p) => ({ ...p, loc: l }), replace: true })}
    />
  );
}
