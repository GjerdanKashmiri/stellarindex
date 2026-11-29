import { useRef, type ReactNode } from "react";
import { useFocusTrap } from "@/hooks/ui-hooks";
import { useIsMobile } from "@/hooks/use-mobile";
import { JournalScreen } from "@/components/journal/JournalScreen";
import { cn } from "@/lib/utils";

const noop = () => {};

/** Desktop: centred modal over the blurred Journal. Mobile: full screen. */
export function TaskModal({
  label,
  children,
  maxH = "calc(100vh - 48px)",
}: {
  label: string;
  children: ReactNode;
  maxH?: string;
}) {
  const isMobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, isMobile);
  if (isMobile)
    return (
      <div ref={ref} role="dialog" aria-label={label} className="min-h-screen bg-solid">
        {children}
      </div>
    );
  return (
    <div className="relative min-h-screen">
      <div
        aria-hidden
        inert
        className="pointer-events-none mx-auto max-w-[1180px] px-8 pt-[26px] pl-[120px] select-none"
      >
        <JournalScreen sessionsOpen={false} setSessionsOpen={noop} tab="gear" setTab={noop} />
      </div>
      <div
        className="fixed inset-0 z-40 flex items-center justify-center p-6"
        style={{ background: "rgba(2,4,10,.66)", backdropFilter: "blur(3px)" }}
      >
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className={cn(
            "si-fade flex w-full max-w-[1180px] flex-col overflow-hidden rounded-[22px] border border-line2 bg-solid shadow-[0_40px_120px_rgba(0,0,0,.6)]",
          )}
          style={{ maxHeight: maxH }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
