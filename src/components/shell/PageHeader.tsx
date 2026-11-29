import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Card } from "@/components/ui/stellar";

export function PageHeader({
  title,
  subline,
  right,
}: {
  title: string;
  subline: ReactNode;
  right?: ReactNode;
}) {
  return (
    <header className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
      <div className="min-w-0">
        <h1 className="font-display text-[28px] leading-tight font-medium md:text-[32px]">
          {title}
        </h1>
        <p className="mt-1 text-[15px] text-muted">{subline}</p>
      </div>
      {right}
    </header>
  );
}

export function PlaceholderCard() {
  return (
    <Card className="flex min-h-[320px] items-center justify-center p-6 text-muted">
      Built in the next prompt
    </Card>
  );
}

export function TaskScreen({
  title,
  subline,
  back,
}: {
  title: string;
  subline: string;
  back: "/" | "/journal";
}) {
  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6 md:px-8 md:py-[26px]">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-[14px] text-muted hover:text-text"
        >
          ← StellarIndex
        </Link>
        <Link
          to={back}
          aria-label="Close"
          className="flex size-11 items-center justify-center rounded-full border border-line2 bg-raised text-text"
        >
          <X size={18} strokeWidth={1.8} />
        </Link>
      </div>
      <PageHeader title={title} subline={subline} />
      <PlaceholderCard />
    </div>
  );
}
