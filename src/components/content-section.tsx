type ContentSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function ContentSection({ title, children }: ContentSectionProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-slate-700 md:text-base">{children}</div>
    </section>
  );
}
