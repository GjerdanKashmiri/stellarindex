import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ImportScreen } from "@/components/import/ImportScreen";
import { DEEP_MS } from "@/lib/import-state";
import { ExportScreen } from "@/components/export/ExportScreen";
import { importView, type ImportTab } from "@/lib/stellarindex-logic";
import { validateImportSearch } from "@/lib/task-search";
import { useStore } from "@/lib/store";

async function mount(node: () => React.ReactNode, heading: string) {
  const root = createRootRoute();
  const index = createRoute({ getParentRoute: () => root, path: "/", component: node });
  const router = createRouter({
    routeTree: root.addChildren([index]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1, name: heading });
}
function ImportHarness({ initial = "result" as ImportTab }) {
  const [tab, setTab] = useState<ImportTab>(initial);
  return (
    <ImportScreen
      tab={tab}
      setTab={setTab}
      setFileParam={() => {}}
      onClose={() => {}}
      onAdd={() => {}}
    />
  );
}

beforeEach(() => useStore.getState().resetDemo());
afterEach(() => vi.useRealTimers());

describe("importView rules", () => {
  it("file 0: 4 done steps, scale matches the rig, challenge complete", () => {
    const v = importView({ file: 0 });
    expect(v.steps).toHaveLength(4);
    expect(v.steps.every((s) => s.state === "done")).toBe(true);
    expect(v.rig.check).toBe("✓ Solved scale 3.10″/px matches the rig");
    expect(v.result.challenge?.title).toBe("Challenge complete — M45 · Pleiades");
  });

  it("file 1: ES 24 matches, Delos 6 points to ES 24, Rig A warns", () => {
    expect(importView({ file: 1 }).rig.check).toBe("✓ Solved scale 1.49″/px matches ES 24 mm 82°");
    expect(importView({ file: 1, ep: "D6" }).rig.check).toContain("points to ES 24 mm 82°");
    const a = importView({ file: 1, rig: "A" });
    expect(a.rig.check).toContain("iPhone");
    expect(a.rig.checkTone).toBe("warn");
    expect(a.rig.why).toBe("Changed by you · auto-match was Rig B.");
  });

  it("file 2: 4th step failed, needs pick; M31 confirmed without challenge; deep solve", () => {
    const v = importView({ file: 2 });
    expect(v.steps[3]?.state).toBe("failed");
    expect(v.files[2]?.status).toBe("Needs your pick");
    const m31 = importView({ file: 2, pick: "M31" });
    expect(m31.files[2]?.status).toBe("Confirmed · M31");
    expect(m31.result.challenge).toBeNull();
    const deep = importView({ file: 2, pick: "M45", deep: true });
    expect(deep.result.idLabel).toBe("Identified · deep solve");
    expect(deep.files[2]?.status).toBe("Solved · M45 (deep)");
  });

  it("offline: match pending, files wait, pending card", () => {
    const v = importView({ file: 0, offline: true });
    expect(v.steps.find((s) => s.title === "Match star pattern")?.state).toBe("pending");
    expect(v.files[0]?.status).toBe("Waits for connection");
    expect(v.result.pending).toBe(true);
  });

  it("validates deep links", () => {
    expect(validateImportSearch({ file: "2" })).toEqual({ file: 2 });
    expect(validateImportSearch({ file: "1", tab: "rig" })).toEqual({ file: 1, tab: "rig" });
    expect(validateImportSearch({ file: "3", tab: "x" })).toEqual({});
  });
});

describe("Import screen", () => {
  it("offline → reconnect replays to solved", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    act(() => useStore.getState().setNetwork("offline"));
    await mount(() => <ImportHarness />, "Import images");
    expect(screen.getByText("Saved · identification pending")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Simulate reconnect (demo)" }));
    for (let i = 0; i < 4; i++) act(() => vi.advanceTimersByTime(1100));
    expect(screen.getByText("Challenge complete — M45 · Pleiades")).toBeInTheDocument();
  });

  it("deep solve asks for Plus, then solves after the scan", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    act(() => useStore.getState().setImports({ file: 2 }, true));
    await mount(() => <ImportHarness />, "Import images");
    fireEvent.click(screen.getByRole("button", { name: "Try deep solve" }));
    fireEvent.click(screen.getByRole("button", { name: "Start free trial" }));
    expect(useStore.getState().plus.trial).toBe(true);
    act(() => vi.advanceTimersByTime(DEEP_MS));
    expect(screen.getByText("Identified · deep solve")).toBeInTheDocument();
  });
});

describe("Export", () => {
  it("format switch changes preview and primary; copy shows Copied; md download name", async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    const create = vi.fn(() => "blob:x");
    Object.assign(URL, { createObjectURL: create, revokeObjectURL: vi.fn() });
    const clicks: string[] = [];
    const orig = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      clicks.push(this.download);
    };
    await mount(() => <ExportScreen onClose={() => {}} />, "Export note");
    expect(screen.getByRole("button", { name: /Save as PDF/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Markdown/ }));
    expect(screen.getByRole("button", { name: /Download \.md/ })).toBeInTheDocument();
    expect(screen.getByTestId("export-preview").querySelector("pre")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Copy to clipboard/ }));
    expect(await screen.findByRole("button", { name: /Copied/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Download \.md/ }));
    expect(create).toHaveBeenCalled();
    expect(clicks).toContain("2026-11-28_M45_note.md");
    HTMLAnchorElement.prototype.click = orig;
    expect(useStore.getState().session.exportFormat).toBe("md");
  });
});
