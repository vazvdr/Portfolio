import { render, screen } from '@testing-library/react';

import AboutPage from '@/app/about/page';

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

jest.mock('@/components/about/AboutContent', () => ({
  __esModule: true,
  default: ({
    experience,
  }: {
    experience: string;
  }) => <div data-testid="about-content">{experience}</div>,
}));

jest.mock('@/components/about/AboutImage', () => ({
  __esModule: true,
  default: () => <div data-testid="about-image">AboutImage</div>,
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

describe('AboutPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the about page in Portuguese by default', async () => {
    render(await AboutPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
    expect(screen.getByTestId('about-content')).toBeInTheDocument();
    expect(screen.getByTestId('about-image')).toBeInTheDocument();
  });

  it('should render the about page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await AboutPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main about page components', async () => {
    render(await AboutPage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
    expect(screen.getByTestId('about-content')).toBeInTheDocument();
    expect(screen.getByTestId('about-image')).toBeInTheDocument();
  });

  it('should pass the calculated experience to AboutContent', async () => {
    const experience = 'valor dinâmico de experiência';
    calculateExperience.mockReturnValue(experience);

    render(await AboutPage());

    expect(calculateExperience).toHaveBeenCalledWith('PT');
    expect(screen.getByTestId('about-content')).toHaveTextContent(
      experience,
    );
  });
});