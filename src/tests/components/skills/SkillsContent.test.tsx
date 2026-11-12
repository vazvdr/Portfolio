
import { render, screen } from '@testing-library/react';
import type { Skill } from '@/components/skills/SkillsContent';
import API from '@/assets/API.webp';
import Fullstack from '@/assets/Fullstack.webp';
import SkillsContent from '@/components/skills/SkillsContent';

const skills: Skill[] = [
  {
    title: 'Frontend',
    description: 'Desenvolvimento de interfaces',
    image: API,
  },
  {
    title: 'Backend',
    description: 'Desenvolvimento de APIs',
    image: Fullstack,
  },
];

describe('SkillsContent', () => {
  it('renders all skill items', () => {
    const { container } = render(<SkillsContent skills={skills} />);

    expect(container.querySelectorAll('.skills-card')).toHaveLength(
      skills.length,
    );
  });

  it('renders the skill descriptions', () => {
    render(<SkillsContent skills={skills} />);

    expect(
      screen.getByText('Desenvolvimento de interfaces'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Desenvolvimento de APIs'),
    ).toBeInTheDocument();
  });

  it('renders the skill images', () => {
    const { container } = render(<SkillsContent skills={skills} />);

    expect(container.querySelectorAll('img')).toHaveLength(skills.length);
  });

  it('renders no skill items when the array is empty', () => {
    const { container } = render(<SkillsContent skills={[]} />);

    expect(container.querySelectorAll('.skills-card')).toHaveLength(0);
  });
});
