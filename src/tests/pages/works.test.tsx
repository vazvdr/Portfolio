import { render, screen } from '@testing-library/react';

import WorksPage from '@/app/works/page';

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

jest.mock('@/components/works/WorksHeader', () => ({
  __esModule: true,
  default: () => <div data-testid="works-header">WorksHeader</div>,
}));

jest.mock('@/components/works/WorksList', () => ({
  __esModule: true,
  default: () => <div data-testid="works-list">WorksList</div>,
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

describe('WorksPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the works page in Portuguese by default', async () => {
    render(await WorksPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the works page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await WorksPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main works page components', async () => {
    render(await WorksPage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
    expect(screen.getByTestId('works-header')).toBeInTheDocument();
    expect(screen.getByTestId('works-list')).toBeInTheDocument();
  });
});