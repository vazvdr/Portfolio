
import { render, screen } from '@testing-library/react';
import SkillsHeader from '@/components/skills/SkillsHeader';

const dictionary = {
  skills: {
    label: 'Habilidades',
    title: {
      line1: 'Minhas',
      line2: 'habilidades',
    },
  },
};

describe('SkillsHeader', () => {
  it('renders the section label', () => {
    render(<SkillsHeader dictionary={dictionary} />);

    expect(screen.getByText(/04 — Habilidades/)).toBeInTheDocument();
  });

  it('renders the first line of the title', () => {
    render(<SkillsHeader dictionary={dictionary} />);

    expect(
      screen.getByRole('heading', { name: /Minhas habilidades/ }),
    ).toBeInTheDocument();
  });

  it('renders the second line of the title', () => {
    render(<SkillsHeader dictionary={dictionary} />);

    expect(screen.getByText('habilidades')).toBeInTheDocument();
  });

  it('renders the heading with different dictionary content', () => {
    render(
      <SkillsHeader
        dictionary={{
          skills: {
            label: 'Skills',
            title: {
              line1: 'My',
              line2: 'expertise',
            },
          },
        }}
      />,
    );

    expect(screen.getByText(/04 — Skills/)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /My expertise/ }),
    ).toBeInTheDocument();
  });
});