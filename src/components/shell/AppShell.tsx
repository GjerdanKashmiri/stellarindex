import { useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Moon, RotateCcw, Users, CircleDot, type LucideIcon } from "lucide-react";
import { NAV_ITEMS, navState, type Area } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { Switch } from "@/components/ui/stellar";
import { SkyBackground } from "./SkyBackground";
import { AvatarMenu } from "./AvatarMenu";
import { DemoPanel } from "./DemoPanel";
import { Welcome } from "./Welcome";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = { moon: Moon, "book-open": BookOpen, users: Users };
const TASK_ROUTES = ["/import", "/export", "/plans"];

const areaFor = (path: string): Area | null =>
  path === "/"
    ? "sky"
    : path.startsWith("/journal")
      ? "journal"
      : path.startsWith("/community")
        ? "community"
        : null;

function useAppEffects(area: Area | null) {
  const { palette, nightVision } = useStore((s) => s.prefs);
  const hydratePrefs = useStore((s) => s.hydratePrefs);
  const hydrateExtras = useStore((s) => s.hydrateExtras);
  const setNetwork = useStore((s) => s.setNetwork);
  const changeArea = useStore((s) => s.changeArea);

  useEffect(() => {
    hydratePrefs();
    hydrateExtras();
    try {
      if (new URLSearchParams(window.location.search).get("offline") === "1") setNetwork("offline");
    } catch {
      /* ignore */
    }
  }, [hydratePrefs, hydrateExtras, setNetwork]);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset["palette"] = palette;
    if (nightVision) html.dataset["nightVision"] = "true";
    else delete html.dataset["nightVision"];
  }, [palette, nightVision]);

  useEffect(() => {
    if (area) changeArea(area);
  }, [area, changeArea]);
}

function Rail({ area }: { area: Area }) {
  const nightVision = useStore((s) => s.prefs.nightVision);
  const setNightVision = useStore((s) => s.setNightVision);
  const resetDemo = useStore((s) => s.resetDemo);
  const trial = useStore((s) => s.plus.trial);

  return (
    <nav
      aria-label="Main"
      className="glass sticky top-0 hidden h-screen w-[88px] shrink-0 flex-col items-center border-r border-line py-6 md:flex"
    >
      <Link
        to="/"
        aria-label="StellarIndex"
        className="flex size-10 items-center justify-center rounded-xl border border-line2 text-accent"
      >
        <CircleDot size={20} strokeWidth={1.8} />
      </Link>
      <ul className="mt-8 flex flex-col gap-5">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon] ?? Moon;
          const st = navState(item.id, area);
          return (
            <li key={item.id}>
              <Link
                to={item.route}
                aria-current={st.ariaCurrent as "page" | undefined}
                className={cn(
                  "flex min-h-11 flex-col items-center gap-1 transition hover:brightness-125",
                  st.active ? "text-text" : "text-muted",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-[52px] items-center justify-center rounded-full",
                    st.active && "bg-accent-soft",
                  )}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-semibold">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col items-center gap-5">
        <Link
          to="/plans"
          className="flex min-h-11 flex-col items-center gap-1 text-muted transition hover:brightness-125"
        >
          <span className="rounded-full border border-accent bg-accent-soft px-2 py-px text-[11px] font-semibold text-accent">
            {trial ? "Plus ✓" : "Plus"}
          </span>
          <span className="text-[11px] font-semibold">Plans</span>
        </Link>
        <div className="flex flex-col items-center gap-1.5 text-muted">
          <Switch small checked={nightVision} onChange={setNightVision} label="Night vision" />
          <span className="text-[11px] font-semibold" aria-hidden>
            Night
          </span>
        </div>
        {area === "sky" && (
          <button
            onClick={resetDemo}
            className="flex min-h-11 flex-col items-center gap-1 text-muted transition hover:brightness-125"
          >
            <RotateCcw size={18} strokeWidth={1.8} />
            <span className="text-[11px] font-semibold">Reset</span>
          </button>
        )}
        <AvatarMenu placement="rail" />
      </div>
    </nav>
  );
}

function TabBar({ area }: { area: Area }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 flex h-[78px] items-start justify-around border-t border-line bg-cover pt-2 backdrop-blur-md md:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = ICONS[item.icon] ?? Moon;
        const st = navState(item.id, area);
        return (
          <Link
            key={item.id}
            to={item.route}
            aria-current={st.ariaCurrent as "page" | undefined}
            className={cn(
              "flex min-h-11 min-w-20 flex-col items-center gap-1",
              st.active ? "text-accent" : "text-muted",
            )}
          >
            <Icon size={22} strokeWidth={1.8} />
            <span className="text-[11px] font-semibold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function Toast() {
  const toast = useStore((s) => s.ui.toast);
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8"
    >
      {toast && (
        <div className="si-fade rounded-full border border-line2 bg-solid px-4 py-2.5 text-[13px] text-text shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const area = areaFor(path);
  useAppEffects(area);
  const isTask = TASK_ROUTES.some((r) => path.startsWith(r));

  return (
    <>
      <SkyBackground />
      {area && !isTask ? (
        <div className="flex min-h-screen">
          <Rail area={area} />
          <main className="min-w-0 flex-1 px-4 pt-6 pb-[100px] md:px-8 md:pt-[26px] md:pb-[26px]">
            <div className="mx-auto max-w-[1180px]">{children}</div>
          </main>
          <TabBar area={area} />
        </div>
      ) : (
        <main className="min-h-screen">{children}</main>
      )}
      <Toast />
      <DemoPanel />
      <Welcome />
    </>
  );
}
