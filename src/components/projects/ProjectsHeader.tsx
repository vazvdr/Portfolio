interface ProjectsHeaderProps {
  dictionary: any;
}

export default function ProjectsHeader({
  dictionary,
}: ProjectsHeaderProps) {
  return (
    <div className="mb-14">
      <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
        05 — {dictionary.projects.label}
      </span>

      <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
        {dictionary.projects.title.line1}
        <br />
        <span className="hero-name-gradient">
          {dictionary.projects.title.line2}
        </span>
      </h1>
    </div>
  );
}