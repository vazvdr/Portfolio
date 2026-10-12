import { fireEvent, render, screen } from '@testing-library/react';

import HeroActions from '@/components/home/HeroActions';
import { getDictionary } from '@/lib/i18n';

jest.mock('@/components/shared/Previews', () => ({
  __esModule: true,
  default: ({ item, active }: { item: { label: string }; active: boolean }) =>
    active ? <div data-testid={`preview-${item.label}`}>{item.label}</div> : null,
}));

const dictionary = getDictionary('PT');

describe('HeroActions', () => {
  it('renders the projects and resume links', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getByRole('link', { name: dictionary.hero.projects })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: dictionary.hero.resume })).toBeInTheDocument();
  });

  it('uses the correct links', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getByRole('link', { name: dictionary.hero.projects })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: dictionary.hero.resume })).toHaveAttribute('href', '/Curriculo-Atualizado.pdf');
  });

  it('opens the resume in a new tab securely', () => {
    render(<HeroActions dictionary={dictionary} />);

    const resumeLink = screen.getByRole('link', { name: dictionary.hero.resume });

    expect(resumeLink).toHaveAttribute('target', '_blank');
    expect(resumeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the text provided by a custom dictionary', () => {
    const customDictionary = {
      ...dictionary,
      hero: { ...dictionary.hero, projects: 'My Projects', resume: 'My Resume' },
    };

    render(<HeroActions dictionary={customDictionary} />);

    expect(screen.getByRole('link', { name: 'My Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'My Resume' })).toBeInTheDocument();
  });

  it('renders exactly two action links', () => {
    render(<HeroActions dictionary={dictionary} />);

    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('shows the projects preview when hovering over the projects button', () => {
    render(<HeroActions dictionary={dictionary} />);

    fireEvent.mouseEnter(screen.getByRole('link', { name: dictionary.hero.projects }).parentElement!);

    expect(screen.getByTestId(`preview-${dictionary.menu.projects}`)).toBeInTheDocument();
  });

  it('shows the resume preview when hovering over the resume button', () => {
    render(<HeroActions dictionary={dictionary} />);

    fireEvent.mouseEnter(screen.getByRole('link', { name: dictionary.hero.resume }).parentElement!);

    expect(screen.getByTestId(`preview-${dictionary.hero.resume}`)).toBeInTheDocument();
  });

  it('hides the preview when the mouse leaves the button container', () => {
    render(<HeroActions dictionary={dictionary} />);

    const container = screen.getByRole('link', { name: dictionary.hero.projects }).parentElement!;

    fireEvent.mouseEnter(container);
    expect(screen.getByTestId(`preview-${dictionary.menu.projects}`)).toBeInTheDocument();

    fireEvent.mouseLeave(container);
    expect(screen.queryByTestId(`preview-${dictionary.menu.projects}`)).not.toBeInTheDocument();
  });
});