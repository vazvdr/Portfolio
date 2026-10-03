import { fireEvent, render, screen } from '@testing-library/react';

import HeaderDesktop from '@/components/shared/header/HeaderDesktop';
import { getDictionary } from '@/lib/i18n';

const setTheme = jest.fn();

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({
    src,
    alt,
    priority: _priority,
    ...props
  }: {
    src: string | { src: string };
    alt: string;
    priority?: boolean;
  }) => (
    <img
      src={typeof src === 'object' ? src.src : src}
      alt={alt}
      {...props}
    />
  ),
}));

jest.mock('next-themes', () => ({
  useTheme: () => ({
    theme: 'dark',
    setTheme,
  }),
}));

jest.mock('@/components/shared/DropdownLanguage', () => ({
  DropdownLanguage: ({ value }: { value: string }) => (
    <button type="button">Idioma: {value}</button>
  ),
}));

jest.mock('@/components/shared/menu/Menu', () => ({
  Menu: ({
    variant,
  }: {
    variant: string;
    dictionary: ReturnType<typeof getDictionary>;
  }) => <nav data-testid="menu">{variant} menu</nav>,
}));

describe('HeaderDesktop', () => {
  const dictionary = getDictionary('PT');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the header', () => {
    render(
      <HeaderDesktop
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('should render the home link with the profile image', () => {
    render(
      <HeaderDesktop
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('link', { name: 'Home' }),
    ).toHaveAttribute('href', '/');

    expect(screen.getByAltText('Vanderson')).toBeInTheDocument();
  });

  it('should render the selected language', () => {
    render(
      <HeaderDesktop
        language="EN"
        dictionary={getDictionary('EN')}
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Idioma: EN' }),
    ).toBeInTheDocument();
  });

  it('should render the desktop menu', () => {
    render(
      <HeaderDesktop
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(screen.getByTestId('menu')).toHaveTextContent(
      'desktop menu',
    );
  });

  it('should render the theme toggle button', () => {
    render(
      <HeaderDesktop
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: 'Alternar tema',
      }),
    ).toBeInTheDocument();
  });

  it('should toggle from dark to light theme', () => {
    render(
      <HeaderDesktop
        language="PT"
        dictionary={dictionary}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Alternar tema',
      }),
    );

    expect(setTheme).toHaveBeenCalledWith('light');
  });
});