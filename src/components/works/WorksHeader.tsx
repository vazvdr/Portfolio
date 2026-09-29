import { getDictionary } from '@/lib/i18n';

interface WorksHeaderProps {
  dictionary: ReturnType<typeof getDictionary>;
}
export default function WorksHeader({ dictionary }: WorksHeaderProps) {
  return (
    <div className="mb-20 max-w-4xl">
      <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
        03 — {dictionary.works.label}
      </span>
      <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
        {dictionary.works.title.line1}
        <br />
        <span className="hero-name-gradient">
          {dictionary.works.title.line2}
        </span>
      </h1>
    </div>
  );
}