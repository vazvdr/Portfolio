import { fireEvent, render, screen } from '@testing-library/react';

import Menu from '@/components/shared/menu/Menu';
import { locales } from '@/lib/i18n';

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

jest.mock('@/components/shared/menu/MenuPreview', () => ({
  __esModule: true,
  default: ({
    item,
    active,
    variant,
  }: {
    item: { label: string };
    active: boolean;
    variant: 'desktop' | 'mobile';
  }) =>
    active ? (
      <div data-testid={`preview-${variant}`}>
        Preview {item.label}
      </div>
    ) : null,
}));

const dictionary = locales.PT;

describe('Menu', () => {
  it('should render all desktop menu items', () => {
    render(
      <Menu
        variant="desktop"
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('link', { name: dictionary.menu.about }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: dictionary.menu.education }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: dictionary.menu.work }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: dictionary.menu.skills }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: dictionary.menu.projects }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: dictionary.menu.contact }),
    ).toBeInTheDocument();
  });

  it('should render all mobile menu items when open', () => {
    render(
      <Menu
        variant="mobile"
        open
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('link', {
        name: `01 ${dictionary.menu.about}`,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: `02 ${dictionary.menu.education}`,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: `03 ${dictionary.menu.work}`,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: `04 ${dictionary.menu.skills}`,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: `05 ${dictionary.menu.projects}`,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: `06 ${dictionary.menu.contact}`,
      }),
    ).toBeInTheDocument();
  });

  it('should apply visible classes when mobile menu is open', () => {
    const { container } = render(
      <Menu
        variant="mobile"
        open
        dictionary={dictionary}
      />,
    );

    const menu = container.querySelector('.menu-theme');

    expect(menu).toHaveClass(
      'visible',
      'scale-100',
      'opacity-100',
    );
  });

  it('should apply hidden classes when mobile menu is closed', () => {
    const { container } = render(
      <Menu
        variant="mobile"
        open={false}
        dictionary={dictionary}
      />,
    );

    const menu = container.querySelector('.menu-theme');

    expect(menu).toHaveClass(
      'invisible',
      'scale-0',
      'opacity-0',
    );
  });

  it('should call onClose when a mobile item is clicked', () => {
    const onClose = jest.fn();

    render(
      <Menu
        variant="mobile"
        open
        onClose={onClose}
        dictionary={dictionary}
      />,
    );

    fireEvent.click(
      screen.getByRole('link', {
        name: `01 ${dictionary.menu.about}`,
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should show mobile preview when touching a menu item', () => {
    render(
      <Menu
        variant="mobile"
        open
        dictionary={dictionary}
      />,
    );

    const aboutLink = screen.getByRole('link', {
      name: `01 ${dictionary.menu.about}`,
    });

    const listItem = aboutLink.parentElement;

    expect(listItem).toBeInTheDocument();

    fireEvent.touchStart(listItem!);

    expect(
      screen.getByTestId('preview-mobile'),
    ).toHaveTextContent(
      `Preview ${dictionary.menu.about}`,
    );
  });

  it('should show desktop preview when hovering a menu item', () => {
    render(
      <Menu
        variant="desktop"
        dictionary={dictionary}
      />,
    );

    const aboutLink = screen.getByRole('link', {
      name: dictionary.menu.about,
    });

    const container = aboutLink.parentElement;

    expect(container).toBeInTheDocument();

    fireEvent.mouseEnter(container!);

    expect(
      screen.getByTestId('preview-desktop'),
    ).toHaveTextContent(
      `Preview ${dictionary.menu.about}`,
    );
  });

  it('should hide desktop preview when mouse leaves a menu item', () => {
    render(
      <Menu
        variant="desktop"
        dictionary={dictionary}
      />,
    );

    const aboutLink = screen.getByRole('link', {
      name: dictionary.menu.about,
    });

    const container = aboutLink.parentElement;

    fireEvent.mouseEnter(container!);

    expect(
      screen.getByTestId('preview-desktop'),
    ).toBeInTheDocument();

    fireEvent.mouseLeave(container!);

    expect(
      screen.queryByTestId('preview-desktop'),
    ).not.toBeInTheDocument();
  });

  it('should highlight the active desktop menu item', () => {
    jest
      .requireMock('next/navigation')
      .usePathname = () => '/about';

    render(
      <Menu
        variant="desktop"
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('link', {
        name: dictionary.menu.about,
      }),
    ).toHaveClass(
      'text-zinc-400',
      'dark:text-lime-400',
    );
  });

  it('should highlight the active mobile menu item', () => {
    jest
      .requireMock('next/navigation')
      .usePathname = () => '/about';

    render(
      <Menu
        variant="mobile"
        open
        dictionary={dictionary}
      />,
    );

    expect(
      screen.getByRole('link', {
        name: `01 ${dictionary.menu.about}`,
      }),
    ).toHaveClass(
      'text-zinc-400',
      'dark:text-lime-400',
    );
  });
});