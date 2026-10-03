import { fireEvent, render, screen } from '@testing-library/react';

import HeaderMobile from '@/components/shared/header/HeaderMobile';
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
    open,
    onClose,
  }: {
    variant: string;
    open?: boolean;
    onClose?: () => void;
    dictionary: ReturnType<typeof getDictionary>;
  }) => (
    <div
      data-testid="mobile-menu"
      data-open={open}
    >
      {variant} menu
      <button type="button" onClick={onClose}>
        Fechar mock
      </button>
    </div>
  ),
}));

describe('HeaderMobile', () => {
  const dictionary = getDictionary('PT');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the header', () => {
    render(
      <HeaderMobile
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('should render the home link with the profile image', () => {
    render(
      <HeaderMobile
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
      <HeaderMobile
        language="EN"
        dictionary={getDictionary('EN')}
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Idioma: EN' }),
    ).toBeInTheDocument();
  });

  it('should render the menu closed initially', () => {
    render(
      <HeaderMobile
        language="PT"
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByTestId('mobile-menu'),
    ).toHaveAttribute('data-open', 'false');

    expect(
      screen.getByRole('button', {
        name: 'Abrir menu',
      }),
    ).toBeInTheDocument();
  });

  it('should open the menu when clicking the menu button', () => {
    render(
      <HeaderMobile
        language="PT"
        dictionary={dictionary}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Abrir menu',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Fechar menu',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('mobile-menu'),
    ).toHaveAttribute('data-open', 'true');
  });

  it('should close the menu when clicking the close mock', () => {
    render(
      <HeaderMobile
        language="PT"
        dictionary={dictionary}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Abrir menu',
      }),
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Fechar mock',
      }),
    );

    expect(
      screen.getByTestId('mobile-menu'),
    ).toHaveAttribute('data-open', 'false');
  });

  it('should toggle from dark to light theme', () => {
    render(
      <HeaderMobile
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