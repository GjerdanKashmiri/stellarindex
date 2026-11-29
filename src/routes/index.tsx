import { createFileRoute } from "@tanstack/react-router";
import { validateSkySearch } from "@/lib/sky-search";
import { SkyScreen } from "@/components/sky/SkyScreen";

export const Route = createFileRoute("/")({
  validateSearch: validateSkySearch,
  head: () => ({
    meta: [
      { title: "Sky · StellarIndex" },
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
