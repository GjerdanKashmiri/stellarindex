import { act, fireEvent, render, screen, within } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { JournalScreen } from "@/components/journal/JournalScreen";
import { noteWordCount } from "@/components/journal/NoteEditor";
import { validateJournalSearch, type JournalTab } from "@/lib/journal-search";
import {
  J_RIGS,
  NET_TIMING,
  OBSERVING_NOTE,
  opticsFor,
  toggleGear,
} from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";

function Harness({ sessions = false }: { sessions?: boolean }) {
  const [open, setOpen] = useState(sessions);
  const [tab, setTab] = useState<JournalTab>("gear");
  return <JournalScreen sessionsOpen={open} setSessionsOpen={setOpen} tab={tab} setTab={setTab} />;
}
async function journal(sessions = false) {
  const root = createRootRoute();
  const index = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <Harness sessions={sessions} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([index]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1, name: "Journal" });
}
const optics = () => screen.getByRole("region", { name: "Optical train" });

beforeEach(() => {
  useStore.getState().resetDemo();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("Rigs and optics", () => {
  it("Rig A and Rig B optics, and removing ES 24 from Rig B", async () => {
    expect(opticsFor(J_RIGS.A).stats).toBe("FOV 2.59° × 2.59° · 3.10″/px · f/4.9");
    expect(opticsFor(J_RIGS.B).stats).toBe("50× · 338 mm effective · 1.49″/px · TFOV 1.64°");
    expect(opticsFor(toggleGear(J_RIGS.B, "eye", "e1")).stats).toBe(
      "200× · 1352 mm effective · 0.37″/px · TFOV 0.36°",
    );
    await journal();
    expect(optics()).toHaveTextContent("FOV 2.59° × 2.59° · 3.10″/px · f/4.9");
    fireEvent.click(screen.getByRole("button", { name: /Rig B:/ }));
    expect(optics()).toHaveTextContent("50× · 338 mm effective · 1.49″/px · TFOV 1.64°");
    fireEvent.click(screen.getByRole("button", { name: /^Eyepieces/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Explore Scientific 82° 24 mm/ }));
    expect(optics()).toHaveTextContent("200× · 1352 mm effective · 0.37″/px · TFOV 0.36°");
  });

  it("New rig creates Rig E, empty, active, Telescopes open", async () => {
    act(() => useStore.setState((s) => ({ rigs: { ...s.rigs, open: [] } })));
    await journal();
    fireEvent.click(screen.getByRole("button", { name: "Add rig" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "New rig" }));
    const e = screen.getByRole("button", { name: /Rig E:/ });
    expect(e).toHaveTextContent("Empty — pick gear below");
    expect(e).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /^Telescopes/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("removing Rig B leaves only A, with no × button", async () => {
    await journal();
    fireEvent.click(
      screen.getByRole("button", { name: "Remove Rig B from this session (stays in your rigs)" }),
    );
    expect(screen.queryByRole("button", { name: /Rig B:/ })).toBeNull();
    expect(screen.getByRole("button", { name: /Rig A:/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Remove Rig/ })).toBeNull();
    expect(useStore.getState().rigs.rigs["B"]).toBeDefined();
  });
});

describe("Sessions", () => {
  it("6 rows newest first, 2 favorites, starring one more makes 3 and survives reload", async () => {
    await journal(true);
    const dialog = screen.getByRole("dialog", { name: "Sessions" });
    const rows = within(dialog).getAllByTestId("session-row");
    expect(rows).toHaveLength(6);
    expect(rows[0]).toHaveTextContent("Pleiades under a waning Moon");
    expect(rows[5]).toHaveTextContent("Dumbbell from the dark site");
    fireEvent.click(within(dialog).getByRole("tab", { name: "Favorites · 2" }));
    expect(within(dialog).getAllByTestId("session-row")).toHaveLength(2);
    fireEvent.click(within(dialog).getByRole("tab", { name: "All · 6" }));
    fireEvent.click(
      within(within(dialog).getAllByTestId("session-row")[0]!).getByRole("button", {
        name: "Add to favorites",
      }),
    );
    fireEvent.click(within(dialog).getByRole("tab", { name: "Favorites · 3" }));
    expect(within(dialog).getAllByTestId("session-row")).toHaveLength(3);
    const favs = useStore.getState().session.favs;
    act(() => useStore.setState((s) => ({ session: { ...s.session, favs: {} } })));
    act(() => useStore.getState().hydrateExtras());
    expect(useStore.getState().session.favs).toEqual(favs);
  });

  it("public visibility tags the active row", async () => {
    await journal(true);
    fireEvent.click(screen.getByRole("radio", { name: "Public" }));
    const row = screen.getAllByTestId("session-row")[0]!;
    expect(row).toHaveTextContent("Rig A · Rig B · Public");
    expect(useStore.getState().ui.toast).toBe("Session is public — it can appear in Community");
  });
});

describe("Offline reconnect", () => {
  it("chip goes offline → syncing → done → hidden; metadata pending until done", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    act(() => useStore.getState().setNetwork("offline"));
    await journal();
    expect(screen.getAllByText("pending").length).toBeGreaterThan(0);
    expect(screen.getByText("Challenge · checks when online")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Offline — 3 images/ }));
    expect(screen.getByText("Back online · identifying 3 images…")).toBeInTheDocument();
    expect(screen.getAllByText("pending").length).toBeGreaterThan(0);
    act(() => vi.advanceTimersByTime(NET_TIMING.syncingMs));
    expect(screen.getByText("3 images identified · note updated")).toBeInTheDocument();
    expect(screen.queryByText("pending")).toBeNull();
    act(() => vi.advanceTimersByTime(NET_TIMING.doneMs));
    expect(screen.queryByText("3 images identified · note updated")).toBeNull();
    expect(useStore.getState().network).toBe("online");
  });
});

describe("Note and deep links", () => {
  it("word count starts at 412 and follows edits", () => {
    expect(noteWordCount(OBSERVING_NOTE.title, OBSERVING_NOTE.body)).toBe(412);
    expect(noteWordCount(OBSERVING_NOTE.title + " again", OBSERVING_NOTE.body)).toBe(413);
  });

  it("validates deep links", () => {
    expect(validateJournalSearch({ sessions: "1", tab: "note", rig: "B" })).toEqual({
      sessions: true,
      tab: "note",
      rig: "B",
    });
    expect(validateJournalSearch({ sessions: "0", tab: "x", rig: "bb" })).toEqual({});
  });
});
