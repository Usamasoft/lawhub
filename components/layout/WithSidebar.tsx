export function WithSidebar({
  children,
  sidebar,
}: {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}) {
  if (!sidebar) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">{children}</div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid lg:grid-cols-[1fr_300px] gap-8 items-start">
      <div className="min-w-0">{children}</div>
      <aside className="hidden lg:block space-y-6 lg:sticky lg:top-24">
        {sidebar}
      </aside>
    </div>
  );
}
