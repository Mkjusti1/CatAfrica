import Link from "next/link";

export default function SectionStub({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="flex flex-col gap-4 px-5 pt-6">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm font-medium text-forest">
        ← Home
      </Link>
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="text-sm text-muted">Planned for this section:</p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-2xl border border-line bg-white px-4 py-3 text-[15px]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
