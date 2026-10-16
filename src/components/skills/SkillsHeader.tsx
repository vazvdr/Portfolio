interface SkillsHeaderProps {
  dictionary: any;
}

export default function SkillsHeader({
  dictionary,
}: SkillsHeaderProps) {
  return (
    <div className="mb-2 mt-15 md:mt-4">
      <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
        04 — {dictionary.skills.label}
      </span>

      <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
        {dictionary.skills.title.line1}
        <br />
        <span className="hero-name-gradient">
          {dictionary.skills.title.line2}
        </span>
      </h1>
    </div>
  );
}