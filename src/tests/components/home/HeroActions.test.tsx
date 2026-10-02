import { render, screen } from '@testing-library/react';
import HeroActions from '@/components/home/HeroActions';

const dictionary = {
  hero: { projects: 'Projetos', resume: 'Currículo'},
};

describe('HeroActions', () => {
  it('renders the projects and resume buttons', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getByRole('link', { name: 'Projetos' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Currículo' })).toBeInTheDocument();
  });

  it('uses the correct links', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute(
      'href',
      '/projects',
    );

    expect(screen.getByRole('link', { name: 'Currículo' })).toHaveAttribute(
      'href',
      '/Curriculo-Atualizado.pdf',
    );
  });

  it('opens the resume in a new tab securely', () => {
    render(<HeroActions dictionary={dictionary} />);

    const resumeLink = screen.getByRole('link', { name: 'Currículo' });

    expect(resumeLink).toHaveAttribute('target', '_blank');
    expect(resumeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the text provided by the dictionary', () => {
    const customDictionary = {
      hero: {
        projects: 'My Projects',
        resume: 'My Resume',
      },
    };

    render(<HeroActions dictionary={customDictionary} />);

    expect(screen.getByRole('link', { name: 'My Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'My Resume' })).toBeInTheDocument();
  });

  it('renders exactly two action links', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getAllByRole('link')).toHaveLength(2);
  });
});