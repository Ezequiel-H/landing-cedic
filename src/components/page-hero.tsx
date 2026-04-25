type PageHeroProps = {
  title: string;
  subtitle: string;
  badge?: string;
};

export function PageHero({ title, subtitle, badge = "Centro Medico" }: PageHeroProps) {
  return (
    <section className="space-y-4 py-4">
      <p className="text-base text-slate-700">
        {badge}
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">{title}</h1>
      <p className="text-base text-slate-700">{subtitle}</p>
    </section>
  );
}
