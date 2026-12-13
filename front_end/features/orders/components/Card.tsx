export function Card({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 font-serif text-xl text-[#0F172A]">
        {Icon && <Icon className="h-4 w-4 text-[#64748B]" />}
        {title}
      </h2>
      {children}
    </section>
  );
}