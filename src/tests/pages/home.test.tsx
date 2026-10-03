import { render, screen } from '@testing-library/react';

import HomePage from '@/app/home/page';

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

jest.mock('@/components/ui/hiperdrive-hero', () => ({
  __esModule: true,
  default: () => <div data-testid="hyperdrive">HyperdriveHero</div>,
}));

jest.mock('@/components/home/HeroContent', () => ({
  __esModule: true,
  default: ({
    experience,
  }: {
    experience: string;
  }) => <div data-testid="hero-content">{experience}</div>,
}));

jest.mock('@/lib/experience', () => ({
  calculateExperience: jest.fn(),
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

const { calculateExperience } = jest.requireMock('@/lib/experience') as {
  calculateExperience: jest.Mock;
};

describe('HomePage', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the home page in Portuguese by default', async () => {
    render(await HomePage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the home page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await HomePage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main home page components', async () => {
    render(await HomePage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('hero-content')).toBeInTheDocument();
  });

  it('should pass the calculated experience to HeroContent', async () => {
    const experience = 'valor dinâmico de experiência';
    calculateExperience.mockReturnValue(experience);

    render(await HomePage());

    expect(calculateExperience).toHaveBeenCalledWith('PT');
    expect(screen.getByTestId('hero-content')).toHaveTextContent(
      experience,
    );
  });
});