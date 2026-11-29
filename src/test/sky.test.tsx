import { useState } from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { SkyScreen } from "@/components/sky/SkyScreen";
import { parseNight, validateSkySearch } from "@/lib/sky-search";
import { useStore } from "@/lib/store";

function Harness({ initial }: { initial: string }) {
  const [night, setNight] = useState(initial);
  return <SkyScreen night={night} setNight={setNight} />;
}

async function renderSky(initial = "") {
  const root = createRootRoute();
  const index = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <Harness initial={initial} />,
  });
  const others = ["/journal", "/plans"].map((path) =>
    createRoute({ getParentRoute: () => root, path, component: () => null }),
  );
  const router = createRouter({
    routeTree: root.addChildren([index, ...others]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  return within(await screen.findByTestId("sky-desktop"));
}

beforeEach(() => {
  useStore.getState().resetDemo();
});

describe("Sky calendar", () => {
  it("November 2026 has 6 blank cells then 30 days, 28 Nov is today", async () => {
    const d = await renderSky();
    const grid = d.getByRole("group", { name: "November 2026" });
    expect(grid.querySelectorAll("[data-day-key]")).toHaveLength(30);
    expect(grid.children[6]).toHaveAttribute("data-day-key", "2026-11-01");
    expect(grid.querySelectorAll("span[aria-hidden]")).toHaveLength(6);
    expect(
      within(grid).getByRole("button", { name: /^Saturday 28 November.*today$/ }),
    ).toBeInTheDocument();
  });
});

describe("Selected night", () => {
  it("13 Dec shows Geminids, four targets with the Double Cluster first, and 'Night of'", async () => {
    const d = await renderSky("2026-12-13");
    const dialog = await screen.findByRole("dialog", { name: "Selected night" });
    expect(within(dialog).getByText("Geminids meteor shower — peak")).toBeInTheDocument();
    const targets = within(dialog)
      .getAllByRole("button", { pressed: true })
      .concat(within(dialog).getAllByRole("button", { pressed: false }));
    expect(targets).toHaveLength(4);
    expect(within(dialog).getAllByRole("button", { pressed: true })[0]).toHaveTextContent(
      "NGC 869/884 · Double Cluster",
    );
    expect(d.getByRole("heading", { level: 1, name: "Sky" }).nextSibling).toHaveTextContent(
      /^Night of/,
    );
  });

  it("quote flow goes idle → consent → sent → offers → done, and a new target resets it", async () => {
    await renderSky("2026-12-13");
    const dialog = await screen.findByRole("dialog", { name: "Selected night" });
    const q = within(dialog);
    fireEvent.click(q.getByRole("button", { name: "Request quotes from shops" }));
    expect(useStore.getState().quote.state).toBe("consent");
    fireEvent.click(q.getByRole("button", { name: "Send request" }));
    expect(useStore.getState().quote.state).toBe("sent");
    fireEvent.click(q.getByRole("button", { name: "Show offers (demo)" }));
    expect(useStore.getState().quote.state).toBe("offers");
    fireEvent.click(q.getByRole("button", { name: "Accept Orion Optika · Belgrade" }));
    expect(q.getByText(/Offer from Orion Optika accepted/)).toBeInTheDocument();
    fireEvent.click(q.getAllByRole("button", { pressed: false })[0]!);
    expect(useStore.getState().quote.state).toBe("idle");
    expect(q.getByRole("button", { name: "Request quotes from shops" })).toBeInTheDocument();
  });
});

describe("Deep links", () => {
  it("accepts nights inside the demo months and ignores others", () => {
    expect(validateSkySearch({ night: "2026-12-13" })).toEqual({ night: "2026-12-13" });
    expect(validateSkySearch({ night: "2030-01-01" })).toEqual({});
    expect(parseNight("2026-11-31")).toBe("");
  });
});

describe("Offline", () => {
  it("shows the offline chip on Sky", async () => {
    act(() => useStore.getState().setNetwork("offline"));
    const d = await renderSky();
    expect(d.getByText("Offline · forecast from 18:40")).toBeInTheDocument();
  });
});
