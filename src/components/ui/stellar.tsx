import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp, CloudOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useFocusTrap } from "@/hooks/ui-hooks";

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { pill?: boolean };

export function PrimaryButton({ className, pill, ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 bg-accent px-5 font-semibold text-accent-ink transition hover:brightness-110 disabled:opacity-50",
        pill ? "rounded-full" : "rounded-[14px]",
        className,
      )}
    />
  );
}

export function SecondaryButton({ className, pill, ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 border border-line2 bg-transparent px-4 text-text transition hover:bg-raised",
        pill ? "rounded-full" : "rounded-xl",
        className,
      )}
    />
  );
}

export function Pill({
  selected,
  className,
  ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      aria-pressed={selected}
      {...p}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition",
        selected
          ? "border-accent bg-accent-soft text-text"
          : "border-line text-muted hover:text-text",
        className,
      )}
    />
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  role = "tab",
  label,
}: {
  options: { id: T; label: ReactNode; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  role?: "tab" | "radio";
  label: string;
}) {
  return (
    <div
      role={role === "tab" ? "tablist" : "radiogroup"}
      aria-label={label}
      className="inline-flex rounded-full bg-raised p-1"
    >
      {options.map((o) => {
        const sel = o.id === value;
        return (
          <button
            key={o.id}
            role={role}
            aria-selected={role === "tab" ? sel : undefined}
            aria-checked={role === "radio" ? sel : undefined}
            onClick={() => onChange(o.id)}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition",
              sel ? "bg-accent-soft text-text" : "text-muted hover:text-text",
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className="rounded-full bg-chip px-1.5 text-[11px] font-semibold text-accent">
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  small,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  small?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative shrink-0 rounded-full transition-colors",
        small ? "h-5 w-9" : "h-7 w-[46px]",
        checked ? "bg-accent" : "bg-line2",
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 -translate-y-1/2 rounded-full bg-text transition-all",
          small ? "size-3.5" : "size-5",
          checked ? (small ? "left-[19px]" : "left-[22px]") : "left-1",
        )}
      />
    </button>
  );
}

export function Card({
  className,
  raised,
  children,
}: {
  className?: string;
  raised?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn("rounded-2xl border border-line", raised ? "bg-raised" : "glass", className)}
    >
      {children}
    </div>
  );
}

export function PlusBadge({ className }: { className?: string }) {
  const trial = useStore((s) => s.plus.trial);
  return (
    <Link
      to="/plans"
      className={cn(
        "inline-flex items-center rounded-full border border-accent bg-accent-soft px-2 py-px text-[11px] font-semibold text-accent",
        className,
      )}
    >
      {trial ? "Plus ✓" : "Plus"}
    </Link>
  );
}

export function OfflineChip({ label = "Offline" }: { label?: string }) {
  return (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-warn px-3 text-xs text-warn">
      <CloudOff size={14} strokeWidth={1.8} /> {label}
    </span>
  );
}

export function BackToTop({ container }: { container?: RefObject<HTMLElement | null> }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = container?.current ?? window;
    const read = () => (container?.current ? container.current.scrollTop : window.scrollY);
    const on = () => setShow(read() > 500);
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [container]);
  if (!show) return null;
  return (
    <button
      aria-label="Back to top"
      onClick={() => (container?.current ?? window).scrollTo({ top: 0, behavior: "smooth" })}
      className="si-fade fixed top-4 left-1/2 z-40 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border border-line2 bg-raised text-text"
    >
      <ArrowUp size={18} strokeWidth={1.8} />
    </button>
  );
}

function Overlay({
  onClose,
  children,
  kind,
}: {
  onClose: () => void;
  children: ReactNode;
  kind: "drawer" | "sheet";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const layers = document.querySelectorAll("[data-si-overlay]");
      if (layers[layers.length - 1] === ref.current) onClose(); // only the top-most overlay closes
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  return (
    <div data-si-overlay ref={ref} className="fixed inset-0 z-50">
      <button
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className={cn(
          "si-fade absolute inset-0 cursor-default",
          kind === "drawer" ? "bg-black/40" : "bg-black/45",
        )}
      />
      {children}
    </div>
  );
}

export function SideDrawer({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <Overlay onClose={onClose} kind="drawer">
      <aside
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        className="si-drawer absolute top-0 right-0 h-full w-[540px] max-w-full overflow-y-auto border-l border-line2 bg-cover p-6 shadow-2xl backdrop-blur-md"
      >
        {children}
      </aside>
    </Overlay>
  );
}

export function BottomSheet({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <Overlay onClose={onClose} kind="sheet">
      <div
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        className="si-sheet absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[26px] bg-solid px-4 pt-3 pb-6"
      >
        <button
          aria-label="Close sheet"
          onClick={onClose}
          className="mx-auto mb-1 flex h-6 w-16 items-start justify-center pt-1"
        >
          <span className="h-1 w-10 rounded-full bg-line2" />
        </button>
        {children}
      </div>
    </Overlay>
  );
}
