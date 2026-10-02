import { render, screen } from '@testing-library/react';

import AboutContent from '@/components/about/AboutContent';

const dictionary = {
  menu: {
    about: 'Sobre',
  },
  about: {
    title: 'Sobre mim',
    paragraph1: {
      text1: 'Sou',
      highlight1: 'desenvolvedor',
      text2: 'com',
      highlight3: 'experiência',
      highlight4: 'Fullstack',
      text3: 'e trabalho com',
      text4: 'tecnologias modernas.',
      text5: ' criando soluções.',
    },
    paragraph2: {
      text1: 'Atuo com',
      highlight1: 'React',
      text2: 'e',
      highlight2: 'Next.js.',
      text3: 'Também utilizo',
      highlight3: 'Node.js',
      text4: 'e',
      highlight4: 'React Native.',
      text5: ' em meus projetos.',
    },
    paragraph3: {
      text1: 'Tenho foco em',
      highlight1: 'performance',
      text2: 'e',
      highlight2: 'arquitetura.',
      text3: ' Busco sempre evoluir.',
    },
  },
};

describe('AboutContent', () => {
  it('renders the section label and title', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    expect(screen.getByText('01 — Sobre')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Sobre mim' }),
    ).toBeInTheDocument();
  });

  it('renders the three about paragraphs', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    const paragraphs = screen.getAllByRole('paragraph');

    expect(paragraphs).toHaveLength(3);
  });

  it('renders the experience provided through props', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    expect(screen.getByText('experience')).toBeInTheDocument();
  });

  it('renders the highlighted values from the first paragraph', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    expect(screen.getByText('desenvolvedor')).toBeInTheDocument();
    expect(screen.getByText('experiência')).toBeInTheDocument();
    expect(screen.getByText('Fullstack')).toBeInTheDocument();
  });

  it('renders the highlighted values from the second paragraph', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Next.js.')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('React Native.')).toBeInTheDocument();
  });

  it('renders the highlighted values from the third paragraph', () => {
    render(<AboutContent dictionary={dictionary} experience="experience" />);

    expect(screen.getByText('performance')).toBeInTheDocument();
    expect(screen.getByText('arquitetura.')).toBeInTheDocument();
  });

  it('uses the provided dictionary values', () => {
    const customDictionary = {
      menu: {
        about: 'About',
      },
      about: {
        title: 'About me',
        paragraph1: {
          text1: 'I am',
          highlight1: 'a developer',
          text2: 'with',
          highlight3: 'professional experience',
          highlight4: 'Fullstack development',
          text3: 'focused on',
          text4: 'modern technologies.',
          text5: ' and scalable solutions.',
        },
        paragraph2: {
          text1: 'I work with',
          highlight1: 'React',
          text2: 'and',
          highlight2: 'Next.js.',
          text3: 'I also use',
          highlight3: 'Node.js',
          text4: 'and',
          highlight4: 'React Native.',
          text5: ' in my projects.',
        },
        paragraph3: {
          text1: 'My focus is',
          highlight1: 'performance',
          text2: 'and',
          highlight2: 'architecture.',
          text3: ' I always seek to improve.',
        },
      },
    };

    render(
      <AboutContent
        dictionary={customDictionary}
        experience="experience"
      />,
    );

    expect(screen.getByText('01 — About')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'About me' }),
    ).toBeInTheDocument();
    expect(screen.getByText('a developer')).toBeInTheDocument();
    expect(screen.getByText('professional experience')).toBeInTheDocument();
    expect(screen.getByText('Fullstack development')).toBeInTheDocument();
    expect(screen.getByText('React Native.')).toBeInTheDocument();
    expect(screen.getByText('performance')).toBeInTheDocument();
    expect(screen.getByText('architecture.')).toBeInTheDocument();
  });
});