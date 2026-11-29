import { act, fireEvent, render, screen, within } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { CommunityScreen } from "@/components/community/CommunityScreen";
import { PlansScreen } from "@/components/plans/PlansScreen";
import { validateCommunitySearch, type CommunityTab } from "@/lib/community-search";
import { useStore } from "@/lib/store";

function Harness({ initial }: { initial: CommunityTab }) {
  const [tab, setTab] = useState<CommunityTab>(initial);
  return <CommunityScreen tab={tab} setTab={setTab} setLocParam={() => {}} />;
}

async function renderIt(node: () => React.ReactNode) {
  const root = createRootRoute();
  const index = createRoute({ getParentRoute: () => root, path: "/", component: node });
  const router = createRouter({
    routeTree: root.addChildren([index]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1 });
}
const community = (tab: CommunityTab = "featured") => renderIt(() => <Harness initial={tab} />);
const scopeNames = () =>
  within(screen.getByRole("radiogroup", { name: "Scope" }))
    .getAllByRole("radio")
    .map((b) => b.textContent);

beforeEach(() => {
  useStore.getState().resetDemo();
});

describe("Featured", () => {
  it("Belgrade scopes, Austin adds Texas with 24 sessions", async () => {
    await community();
    expect(scopeNames()).toEqual(["World", "Europe", "Serbia"]);
    act(() => useStore.getState().setLoc("AUS"));
    expect(scopeNames()).toEqual(["World", "North America", "USA", "Texas"]);
    fireEvent.click(screen.getByRole("radio", { name: "Texas" }));
    expect(screen.getByText("Top 24 public sessions · Texas · this month")).toBeInTheDocument();
  });

  it("Featured badge follows the selected scope: World 50, Texas 24", async () => {
    act(() => useStore.getState().setLoc("AUS"));
    await community();
    const badge = () => screen.getByRole("tab", { name: /Featured/ });
    expect(badge()).toHaveTextContent("50");
    fireEvent.click(screen.getByRole("radio", { name: "Texas" }));
    expect(badge()).toHaveTextContent("24");
    fireEvent.click(screen.getByRole("radio", { name: "World" }));
    expect(badge()).toHaveTextContent("50");
  });

  it("shows 10, Show more reaches 50, heart adds one and persists", async () => {
    await community();
    expect(screen.getAllByRole("article")).toHaveLength(10);
    for (let i = 0; i < 4; i++)
      fireEvent.click(screen.getByRole("button", { name: /^Show 10 more/ }));
    expect(screen.getAllByRole("article")).toHaveLength(50);
    expect(screen.queryByRole("button", { name: /^Show 10 more/ })).toBeNull();
    const heart = screen.getAllByRole("button", { name: "Appreciate this session" })[0]!;
    const before = Number(heart.textContent!.replace(/\D/g, ""));
    fireEvent.click(heart);
    const pressed = screen.getByRole("button", { name: "Remove appreciation" });
    expect(Number(pressed.textContent!.replace(/\D/g, ""))).toBe(before + 1);
    const liked = useStore.getState().community.liked;
    act(() => useStore.setState({ community: { ...useStore.getState().community, liked: [] } }));
    act(() => useStore.getState().hydrateExtras());
    expect(useStore.getState().community.liked).toEqual(liked);
  });
});

describe("Events", () => {
  it("6 at 100 km with badge 6, 8 at any distance, Talk + 25 km shows the Siril clinic", async () => {
    await community("events");
    expect(screen.getAllByRole("article")).toHaveLength(6);
    expect(screen.getByRole("tab", { name: /Events/ })).toHaveTextContent("6");
    fireEvent.click(screen.getByRole("radio", { name: "Any distance" }));
    expect(screen.getAllByRole("article")).toHaveLength(8);
    fireEvent.click(screen.getByRole("radio", { name: "25 km" }));
    fireEvent.click(screen.getByRole("radio", { name: "Talk" }));
    const list = screen.getAllByRole("article");
    expect(list).toHaveLength(1);
    expect(list[0]).toHaveTextContent("Processing clinic: stacking in Siril");
  });

  it("posting 'Test' with empty Where creates an online event first", async () => {
    await community("events");
    fireEvent.click(screen.getByRole("button", { name: "+ Event" }));
    const post = screen.getByRole("button", { name: "Post event" });
    expect(post).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Test" } });
    fireEvent.click(post);
    const first = screen.getAllByRole("article")[0]!;
    expect(first).toHaveTextContent("Test");
    expect(first).toHaveTextContent("Online");
    expect(first).toHaveTextContent("1 going · posted by you");
  });

  it("Tara ticket", async () => {
    await community("events");
    fireEvent.click(screen.getByRole("radio", { name: "Any distance" }));
    const tara = screen.getAllByRole("article").find((a) => a.textContent!.includes("Tara"))!;
    fireEvent.click(within(tara).getByRole("button", { name: "Get ticket · €40" }));
    expect(within(tara).getByRole("button", { name: "✓ Ticket bought" })).toBeInTheDocument();
    expect(tara).toHaveTextContent("20 going · 11 places left · ticket includes QR check-in");
  });

  it("deep link params validate and offline shows the banner", async () => {
    expect(validateCommunitySearch({ tab: "events", loc: "AUS" })).toEqual({
      tab: "events",
      loc: "AUS",
    });
    expect(validateCommunitySearch({ tab: "x", loc: "NYC" })).toEqual({});
    act(() => useStore.getState().setNetwork("offline"));
    await community();
    expect(screen.getByText("You’re offline · saved at 18:40")).toBeInTheDocument();
  });
});

describe("Plans", () => {
  it("trial shows the active sentence and survives a reload", async () => {
    await renderIt(() => <PlansScreen />);
    fireEvent.click(screen.getByRole("button", { name: "Try Plus free for 14 days" }));
    expect(screen.getByText(/Plus trial active \(demo\)/)).toBeInTheDocument();
    act(() => useStore.setState({ plus: { trial: false } }));
    act(() => useStore.getState().hydrateExtras());
    expect(useStore.getState().plus.trial).toBe(true);
  });
});
