/** Placeholder with the same frame as Import / Export while their code loads. */
export function TaskSkeleton({ label, cols }: { label: string; cols: 2 | 3 }) {
  const bar = "rounded-xl bg-raised";
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-0 md:p-6">
      <div
        role="status"
        aria-label={`Loading ${label}`}
        className="flex h-full w-full max-w-[1180px] flex-col overflow-hidden bg-solid md:h-[min(820px,calc(100vh-48px))] md:rounded-[22px] md:border md:border-line2"
      >
        <div className="border-b border-line px-[22px] py-[18px]">
          <div className={`h-7 w-48 ${bar}`} />
          <div className={`mt-2 h-4 w-72 max-w-full ${bar}`} />
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-5 px-[22px] py-5 md:flex-row">
          <div className={`h-40 md:h-auto md:w-[300px] ${bar}`} />
          <div className={`min-h-[320px] flex-1 ${bar}`} />
          {cols === 3 && <div className={`hidden md:block md:w-[340px] ${bar}`} />}
        </div>
        <div className="h-[70px] border-t border-line" />
      </div>
    </div>
  );
}
