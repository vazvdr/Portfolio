import { render, screen } from '@testing-library/react';

import MenuPreview from '@/components/shared/menu/MenuPreview';
import type { MenuItem } from '@/constants/menuItems';

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({
    src,
    alt,
    fill: _fill,
    ...props
  }: {
    src: string | { src: string };
    alt: string;
    fill?: boolean;
  }) => (
    <img
      src={typeof src === 'object' ? src.src : src}
      alt={alt}
      {...props}
    />
  ),
}));

jest.mock('motion/react', () => ({
  AnimatePresence: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <>{children}</>,
  motion: {
    div: ({ children, ...props }: any) => (
      <div {...props}>{children}</div>
    ),
  },
}));

const mockItem: MenuItem = {
  id: 'about',
  label: 'Sobre',
  href: '/about',
  preview: '/about.webp',
};

describe('MenuPreview', () => {
  it('should not render the preview when inactive', () => {
    render(
      <MenuPreview
        item={mockItem}
        active={false}
        variant="desktop"
      />,
    );

    expect(
      screen.queryByAltText('Preview Sobre'),
    ).not.toBeInTheDocument();
  });

  it('should render the preview when active', () => {
    render(
      <MenuPreview
        item={mockItem}
        active
        variant="desktop"
      />,
    );

    expect(
      screen.getByAltText('Preview Sobre'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Sobre'),
    ).toBeInTheDocument();
  });

  it('should render the correct preview image', () => {
    render(
      <MenuPreview
        item={mockItem}
        active
        variant="desktop"
      />,
    );

    expect(
      screen.getByAltText('Preview Sobre'),
    ).toHaveAttribute('src', '/about.webp');
  });

  it('should apply desktop preview classes', () => {
    const { container } = render(
      <MenuPreview
        item={mockItem}
        active
        variant="desktop"
      />,
    );

    const preview = container.querySelector(
      '.pointer-events-none',
    );

    expect(preview).toHaveClass(
      'w-64',
      'left-1/2',
      'top-[calc(100%+1rem)]',
    );
  });

  it('should apply mobile preview classes', () => {
    const { container } = render(
      <MenuPreview
        item={mockItem}
        active
        variant="mobile"
      />,
    );

    const preview = container.querySelector(
      '.pointer-events-none',
    );

    expect(preview).toHaveClass(
      'w-40',
      'right-4',
      'top-1/2',
    );
  });

  it('should use the desktop image size', () => {
    render(
      <MenuPreview
        item={mockItem}
        active
        variant="desktop"
      />,
    );

    expect(
      screen.getByAltText('Preview Sobre'),
    ).toHaveAttribute('sizes', '256px');
  });

  it('should use the mobile image size', () => {
    render(
      <MenuPreview
        item={mockItem}
        active
        variant="mobile"
      />,
    );

    expect(
      screen.getByAltText('Preview Sobre'),
    ).toHaveAttribute('sizes', '160px');
  });
});