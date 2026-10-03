import { render, screen } from '@testing-library/react';

import EducationPage from '@/app/education/page';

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

jest.mock('@/components/education/EducationTimeline', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="education-timeline">EducationTimeline</div>
  ),
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

describe('EducationPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the education page in Portuguese by default', async () => {
    render(await EducationPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the education page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await EducationPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main education page components', async () => {
    render(await EducationPage());

    expect(
      screen.getByTestId('education-timeline'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
  });
});