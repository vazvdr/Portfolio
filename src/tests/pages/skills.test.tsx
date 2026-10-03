import { render, screen } from '@testing-library/react';

import SkillsPage from '@/app/skills/page';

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

jest.mock('@/components/skills/SkillsHeader', () => ({
  __esModule: true,
  default: () => <div data-testid="skills-header">SkillsHeader</div>,
}));

jest.mock('@/components/skills/SkillsContent', () => ({
  __esModule: true,
  default: ({
    skills,
  }: {
    skills: unknown[];
  }) => (
    <div data-testid="skills-content">
      Skills: {skills.length}
    </div>
  ),
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

describe('SkillsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the skills page in Portuguese by default', async () => {
    render(await SkillsPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the skills page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await SkillsPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main skills page components', async () => {
    render(await SkillsPage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
    expect(screen.getByTestId('skills-header')).toBeInTheDocument();
    expect(screen.getByTestId('skills-content')).toBeInTheDocument();
  });

  it('should pass the skills to SkillsContent', async () => {
    render(await SkillsPage());

    expect(screen.getByTestId('skills-content')).toHaveTextContent(
      'Skills:',
    );
  });
});