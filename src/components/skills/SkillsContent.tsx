import Image from 'next/image';
import type { StaticImageData } from 'next/image';

export interface Skill {
  title: string;
  description: string;
  image: StaticImageData;
}

interface SkillsContentProps {
  skills: Skill[];
}

export default function SkillsContent({ skills }: SkillsContentProps) {
  return (
    <div className="skills-card-text grid grid-cols-1 gap-8 py-10 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <div key={skill.title} className="relative p-2">
          <div className="skills-card group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300">
            <Image src={skill.image} alt="" fill preload={index === 0} quality={75} className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.08]" />
            <div className="pointer-events-none absolute inset-0 z-[1] bg-black/70" />
            <div className="pointer-events-none relative z-10 p-6 md:p-7">
              <span className="mb-4 block font-semibold">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="text-2xl font-semibold">{skill.title}</h3>
              <p className="mt-5 font-semibold">{skill.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}