export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-20">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">{children}</div>}
      </div>
    </section>
  );
}
