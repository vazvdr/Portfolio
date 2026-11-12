
import { fireEvent, render, screen } from '@testing-library/react';
import ProjectCard from '@/components/projects/ProjectCard';

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({
    fill,
    ...props
  }: React.ComponentProps<'img'> & { fill?: boolean }) => (
    <img {...props} />
  ),
}));

const dictionary = {
  projects: {
    technologies: 'Tecnologias',
    actions: {
      github: 'GitHub',
      documentation: 'Documentação',
      website: 'Website',
    },
  },
};

const project = {
  number: '01',
  title: 'Projeto de Teste',
  type: 'Fullstack',
  description: 'Descrição fictícia do projeto para testes.',
  image: '/project.webp',
  technologies: [
    {
      name: 'React',
      icon: '/react.svg',
    },
    {
      name: 'Node.js',
      icon: '/node.svg',
    },
    {
      name: 'TypeScript',
      icon: '/typescript.svg',
    },
  ],
  github: 'https://github.com/example/project',
  documentation: 'https://docs.example.com/project',
  website: 'https://example.com/project',
};

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(
      screen.getByRole('heading', {
        name: 'Projeto de Teste',
      }),
    ).toBeInTheDocument();
  });

  it('renders the project number', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders the project type', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(screen.getByText('Fullstack')).toBeInTheDocument();
  });

  it('renders the project description', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(
      screen.getByText('Descrição fictícia do projeto para testes.'),
    ).toBeInTheDocument();
  });

  it('renders the technologies section title', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(screen.getByText('Tecnologias')).toBeInTheDocument();
  });

  it('renders all project technologies', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('renders technology icons as decorative images', () => {
    const { container } = render(
      <ProjectCard project={project} dictionary={dictionary} />,
    );

    for (const technology of project.technologies) {
      const icon = container.querySelector(`img[src="${technology.icon}"]`);

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute('alt', '');
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    }
  });

  it('does not render the project image before hover', () => {
    const { container } = render(
      <ProjectCard project={project} dictionary={dictionary} />,
    );

    expect(
      container.querySelector('img[src="/project.webp"]'),
    ).not.toBeInTheDocument();
  });
  
  it('renders the GitHub link when a GitHub URL is available', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    const githubLink = screen.getByRole('link', {
      name: 'GitHub',
    });

    expect(githubLink).toHaveAttribute(
      'href',
      'https://github.com/example/project',
    );
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the documentation link when a documentation URL is available', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    const documentationLink = screen.getByRole('link', {
      name: 'Documentação',
    });

    expect(documentationLink).toHaveAttribute(
      'href',
      'https://docs.example.com/project',
    );
    expect(documentationLink).toHaveAttribute('target', '_blank');
    expect(documentationLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the website link', () => {
    render(<ProjectCard project={project} dictionary={dictionary} />);

    const websiteLink = screen.getByRole('link', {
      name: 'Website',
    });

    expect(websiteLink).toHaveAttribute(
      'href',
      'https://example.com/project',
    );
    expect(websiteLink).toHaveAttribute('target', '_blank');
    expect(websiteLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders GitHub as a non-link when the project has no GitHub URL', () => {
    render(
      <ProjectCard
        project={{
          ...project,
          github: '#',
        }}
        dictionary={dictionary}
      />,
    );

    const githubText = screen.getByText('GitHub');

    expect(githubText.tagName).toBe('SPAN');
    expect(
      screen.queryByRole('link', { name: 'GitHub' }),
    ).not.toBeInTheDocument();
  });

  it('renders documentation as a non-link when the project has no documentation URL', () => {
    render(
      <ProjectCard
        project={{
          ...project,
          documentation: '#',
        }}
        dictionary={dictionary}
      />,
    );

    const documentationText = screen.getByText('Documentação');

    expect(documentationText.tagName).toBe('SPAN');
    expect(
      screen.queryByRole('link', { name: 'Documentação' }),
    ).not.toBeInTheDocument();
  });

  it('renders GitHub and documentation links independently', () => {
    render(
      <ProjectCard
        project={{
          ...project,
          github: '#',
        }}
        dictionary={dictionary}
      />,
    );

    expect(
      screen.queryByRole('link', { name: 'GitHub' }),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: 'Documentação',
      }),
    ).toHaveAttribute(
      'href',
      'https://docs.example.com/project',
    );
  });

  it('renders the website link even when GitHub and documentation are unavailable', () => {
    render(
      <ProjectCard
        project={{
          ...project,
          github: '#',
          documentation: '#',
        }}
        dictionary={dictionary}
      />,
    );

    expect(
      screen.queryByRole('link', {
        name: 'GitHub',
      }),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole('link', {
        name: 'Documentação',
      }),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: 'Website',
      }),
    ).toHaveAttribute(
      'href',
      'https://example.com/project',
    );
  });
});
