
import { render, screen } from '@testing-library/react';
import SkillsContent from '@/components/skills/SkillsContent';

jest.mock('@/components/ui/card-hover-effect', () => ({
  HoverEffect: ({
    items,
    className,
  }: {
    items: Array<{ title: string; description: string; image: string }>;
    className?: string;
  }) => (
    <div data-testid="hover-effect" className={className}>
      {items.map((item) => (
        <div key={item.title} data-testid="skill-item">
          <span>{item.title}</span>
          <span>{item.description}</span>
          <span>{item.image}</span>
        </div>
      ))}
    </div>
  ),
}));

const skills = [
  {
    title: 'Frontend',
    description: 'Desenvolvimento de interfaces',
    image: '/frontend.webp',
  },
  {
    title: 'Backend',
    description: 'Desenvolvimento de APIs',
    image: '/backend.webp',
  },
];

describe('SkillsContent', () => {
  it('renders the HoverEffect component', () => {
    render(<SkillsContent skills={skills} />);

    expect(screen.getByTestId('hover-effect')).toBeInTheDocument();
  });

  it('passes the skills to HoverEffect', () => {
    render(<SkillsContent skills={skills} />);

    expect(screen.getAllByTestId('skill-item')).toHaveLength(2);
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
  });

  it('passes the skill descriptions', () => {
    render(<SkillsContent skills={skills} />);

    expect(
      screen.getByText('Desenvolvimento de interfaces'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Desenvolvimento de APIs'),
    ).toBeInTheDocument();
  });

  it('passes the image values', () => {
    render(<SkillsContent skills={skills} />);

    expect(screen.getByText('/frontend.webp')).toBeInTheDocument();
    expect(screen.getByText('/backend.webp')).toBeInTheDocument();
  });

  it('passes the expected className to HoverEffect', () => {
    render(<SkillsContent skills={skills} />);

    expect(screen.getByTestId('hover-effect')).toHaveClass('skills-card-text');
  });

  it('renders no skill items when the array is empty', () => {
    render(<SkillsContent skills={[]} />);

    expect(screen.queryByTestId('skill-item')).not.toBeInTheDocument();
  });
});