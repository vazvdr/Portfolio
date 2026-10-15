import { HoverEffect } from '@/components/ui/card-hover-effect';

export interface Skill {
  title: string;
  description: string;
  image: import('next/image').StaticImageData;
}

interface SkillsContentProps {
  skills: Skill[];
}

export default function SkillsContent({ skills }: SkillsContentProps) {
  return (
    <HoverEffect
      items={skills}
      className="skills-card-text grid grid-cols-1 gap-8 py-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    />
  );
}