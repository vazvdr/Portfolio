interface SocialLinksProps {
  dictionary: any;
}

export default function SocialLinks({ dictionary }: SocialLinksProps) {
  return (
    <div className="mt-8 flex items-center gap-5 uppercase tracking-[0.15em]">
      <a
        href="https://www.linkedin.com/in/vanderson-de-azevedo/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-all hover:scale-105 hover:opacity-60"
      >
        {dictionary.social.linkedin}
      </a>
      <a
        href="https://github.com/vazvdr"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-all hover:scale-105 hover:opacity-60"
      >
        {dictionary.social.github}
      </a>
      <a
        href="https://www.instagram.com/vanderson.tech"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-all hover:scale-105 hover:opacity-60"
      >
        {dictionary.social.instagram}
      </a>
    </div>
  );
}