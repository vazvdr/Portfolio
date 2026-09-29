import { HoverEffect } from '@/components/ui/card-hover-effect';

interface Skill {
  title: string;
  description: string;
  image: any;
}

interface SkillsContentProps {
  skills: Skill[];
}

export default function SkillsContent({
  skills,
}: SkillsContentProps) {
  return <HoverEffect items={skills} className="skills-card-text" />;
}