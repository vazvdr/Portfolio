import { fireEvent, render, screen } from '@testing-library/react';
import type { StaticImageData } from 'next/image';

import { HoverEffect } from '@/components/ui/card-hover-effect';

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
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  motion: {
    span: ({
      children,
      initial,
      animate,
      exit,
      transition,
      layoutId,
      ...props
    }: any) => <span {...props}>{children}</span>,
  },
}));

const mockImage = (src: string): StaticImageData => ({
  src,
  height: 100,
  width: 100,
  blurDataURL: '',
  blurWidth: 0,
  blurHeight: 0,
});

const mockItems = [
  {
    title: 'Frontend',
    description: 'Desenvolvimento de interfaces',
    image: mockImage('/frontend.webp'),
  },
  {
    title: 'Backend',
    description: 'Desenvolvimento de APIs',
    image: mockImage('/backend.webp'),
  },
];

describe('HoverEffect', () => {
  it('should render all items', () => {
    render(<HoverEffect items={mockItems} />);

    expect(screen.getByRole('heading', { name: 'Frontend' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Backend' })).toBeInTheDocument();

    expect(
      screen.getByText('Desenvolvimento de interfaces'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Desenvolvimento de APIs'),
    ).toBeInTheDocument();
  });

  it('should render the correct item numbers', () => {
    render(<HoverEffect items={mockItems} />);

    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('02')).toBeInTheDocument();
  });

  it('should render the item images', () => {
    render(<HoverEffect items={mockItems} />);

    const images = screen.getAllByRole('presentation');

    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute('src', '/frontend.webp');
    expect(images[1]).toHaveAttribute('src', '/backend.webp');
  });

  it('should apply the custom className', () => {
    const { container } = render(
      <HoverEffect items={mockItems} className="custom-class" />,
    );

    const grid = container.firstChild;

    expect(grid).toHaveClass('custom-class');
  });

  it('should render an empty list without crashing', () => {
    const { container } = render(<HoverEffect items={[]} />);

    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('should show the hover background when entering an item', () => {
    const { container } = render(<HoverEffect items={mockItems} />);

    const firstCard = screen.getByRole('heading', {
      name: 'Frontend',
    }).parentElement?.parentElement?.parentElement;

    expect(firstCard).toBeInTheDocument();

    fireEvent.pointerEnter(firstCard!);

    expect(
      container.querySelector('.skills-card-hover'),
    ).toBeInTheDocument();
  });

  it('should remove the hover background when leaving an item', () => {
    const { container } = render(<HoverEffect items={mockItems} />);

    const firstCard = screen.getByRole('heading', {
      name: 'Frontend',
    }).parentElement?.parentElement?.parentElement;

    expect(firstCard).toBeInTheDocument();

    fireEvent.pointerEnter(firstCard!);

    expect(
      container.querySelector('.skills-card-hover'),
    ).toBeInTheDocument();

    fireEvent.pointerLeave(firstCard!);

    expect(
      container.querySelector('.skills-card-hover'),
    ).not.toBeInTheDocument();
  });

  it('should show the hover background only for the hovered item', () => {
    const { container } = render(<HoverEffect items={mockItems} />);

    const firstCard = screen.getByRole('heading', {
      name: 'Frontend',
    }).parentElement?.parentElement?.parentElement;

    const secondCard = screen.getByRole('heading', {
      name: 'Backend',
    }).parentElement?.parentElement?.parentElement;

    expect(firstCard).toBeInTheDocument();
    expect(secondCard).toBeInTheDocument();

    fireEvent.pointerEnter(firstCard!);

    expect(container.querySelectorAll('.skills-card-hover')).toHaveLength(1);

    fireEvent.pointerLeave(firstCard!);
    fireEvent.pointerEnter(secondCard!);

    expect(container.querySelectorAll('.skills-card-hover')).toHaveLength(1);
  });
});