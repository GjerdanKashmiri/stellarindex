import { act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NET_TIMING } from "@/lib/stellarindex-logic";
import { reconnectToast, useStore } from "@/lib/store";
import { validateExportSearch } from "@/lib/task-search";
import { skyTitle } from "@/lib/titles";

describe("offline everywhere", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    act(() => useStore.getState().resetDemo());
  });
  afterEach(() => vi.useRealTimers());

  it("queues community actions while offline and reports the real count on reconnect", () => {
    const s = useStore.getState();
    act(() => {
      s.goOffline();
      s.toggleLike("r1");
      s.toggleEvent("e1");
      s.toggleEvent("e2");
      s.toggleLike("r2");
      s.toggleLike("r2"); // undone, so not sent
    });
    expect(useStore.getState().queued).toEqual(["r1", "e1", "e2"]);
    act(() => useStore.getState().reconnect());
    expect(useStore.getState().network).toBe("syncing");
    act(() => vi.advanceTimersByTime(NET_TIMING.syncingMs));
    expect(useStore.getState().queued).toEqual([]);
    expect(useStore.getState().ui.toast).toBe("3 actions sent");
    act(() => vi.advanceTimersByTime(NET_TIMING.doneMs));
    expect(useStore.getState().network).toBe("online");
  });

  it("actions taken online are not queued; reconnect with nothing queued updates the forecast", () => {
    act(() => useStore.getState().toggleLike("r1"));
    expect(useStore.getState().queued).toEqual([]);
    expect(reconnectToast(0)).toBe("Forecast updated");
    expect(reconnectToast(1)).toBe("1 action sent");
  });

  it("reset brings the welcome card back", () => {
    act(() => useStore.getState().setWelcomeSeen());
    expect(useStore.getState().prefs.welcome).toBe(true);
    act(() => useStore.getState().resetDemo());
    expect(useStore.getState().prefs.welcome).toBe(false);
  });
});

describe("deep links and titles", () => {
  it("export accepts only the four formats", () => {
    expect(validateExportSearch({ format: "reddit" })).toEqual({ format: "reddit" });
    expect(validateExportSearch({ format: "docx" })).toEqual({});
  });
  it("names the open night in the title", () => {
    expect(skyTitle("2026-12-13")).toBe("Night of 13 Dec · StellarIndex");
    expect(skyTitle("")).toBe("Sky · StellarIndex");
  });
});
