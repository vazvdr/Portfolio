import { render, screen } from '@testing-library/react';

import ProjectPage from '@/app/projects/page';

jest.mock('next/headers', () => ({
  cookies: jest.fn(),
}));

jest.mock('@/components/shared/header/HeaderWrapper', () => ({
  __esModule: true,
  default: ({ language }: { language: string }) => (
    <div data-testid="header">Header {language}</div>
  ),
}));

jest.mock('@/components/shared/Footer', () => ({
  __esModule: true,
  default: ({ language }: { language: string }) => (
    <div data-testid="footer">Footer {language}</div>
  ),
}));

jest.mock('@/components/shared/ButtonTop', () => ({
  __esModule: true,
  default: () => <div data-testid="button-top">ButtonTop</div>,
}));

jest.mock('@/components/ui/hiperdrive-hero', () => ({
  __esModule: true,
  default: () => <div data-testid="hyperdrive">HyperdriveHero</div>,
}));

jest.mock('@/components/projects/ProjectsHeader', () => ({
  __esModule: true,
  default: () => <div data-testid="projects-header">ProjectsHeader</div>,
}));

jest.mock('@/components/projects/ProjectsGrid', () => ({
  __esModule: true,
  default: ({
    projects,
  }: {
    projects: unknown[];
  }) => (
    <div data-testid="projects-grid">
      Projects: {projects.length}
    </div>
  ),
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

describe('ProjectPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the projects page in Portuguese by default', async () => {
    render(await ProjectPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the projects page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await ProjectPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main projects page components', async () => {
    render(await ProjectPage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
    expect(screen.getByTestId('projects-header')).toBeInTheDocument();
    expect(screen.getByTestId('projects-grid')).toBeInTheDocument();
  });

  it('should pass the projects to ProjectsGrid', async () => {
    render(await ProjectPage());

    expect(screen.getByTestId('projects-grid')).toHaveTextContent(
      'Projects:',
    );
  });
});