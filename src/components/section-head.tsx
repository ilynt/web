export function SectionHead({ title, id, children }: { title: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="grid items-end gap-6 md:grid-cols-12">
      <h2 id={id} className="display text-[clamp(2.25rem,5vw,4.25rem)] md:col-span-7">
        {title}
      </h2>
      {children && <div className="prose-lab max-w-md md:col-span-4 md:col-start-9">{children}</div>}
    </div>
  );
}
