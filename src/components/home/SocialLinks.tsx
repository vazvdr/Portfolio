import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function SocialLinks() {
  return (
    <div className="mt-8 flex items-center gap-5">
      <a href="https://www.linkedin.com/in/vanderson-de-azevedo/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        className="transition-all hover:scale-110">
        <FaLinkedin size={36} aria-hidden="true" className="hover:text-blue-500" />
      </a>
      <a href="https://github.com/vazvdr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
        className="transition-all hover:scale-110">
        <FaGithub size={36} aria-hidden="true" className="hover:text-zinc-600" />
      </a>
      <a href="https://www.instagram.com/vanderson.tech"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
        className="transition-all hover:scale-110">
        <FaInstagram size={36} aria-hidden="true" className="hover:text-red-400" />
      </a>
    </div>
  );
}