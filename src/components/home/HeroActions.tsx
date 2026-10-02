interface HeroActionsProps {
  dictionary: any;
}

export default function HeroActions({
  dictionary,
}: HeroActionsProps) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      <a
        href="/projects"
        className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] transition-all hover:scale-105">
        {dictionary.hero.projects}
      </a>
      <a
        href="/Curriculo-Atualizado.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] transition-all hover:scale-105">
        {dictionary.hero.resume}
      </a>
    </div>
  );
}