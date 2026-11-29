import { createFileRoute } from "@tanstack/react-router";
import { validateSkySearch } from "@/lib/sky-search";
import { SkyScreen } from "@/components/sky/SkyScreen";
import { skyTitle } from "@/lib/titles";

export const Route = createFileRoute("/")({
  validateSearch: validateSkySearch,
  head: ({ match }) => ({
    meta: [
      { title: skyTitle(match.search.night) },
      {
        name: "description",
        content: "Plan tonight's observing: moon, clouds, darkness and targets.",
      },
      { property: "og:title", content: "Sky · StellarIndex" },
      {
        property: "og:description",
        content: "Plan tonight's observing: moon, clouds, darkness and targets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://stellarindex.lovable.app/og.png" },
      { name: "twitter:image", content: "https://stellarindex.lovable.app/og.png" },
    ],
  }),
  component: Sky,
});

function Sky() {
  const { night = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setNight = (k: string) =>
    navigate({
      to: "/",
      search: (prev) => (k ? { ...prev, night: k } : {}),
      replace: !!night && !!k,
    });
  return <SkyScreen night={night} setNight={setNight} />;
}
