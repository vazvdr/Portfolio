import { fireEvent, render, screen } from '@testing-library/react';
import EducationItem from '@/components/education/EducationItem';

const certificate = {
  id: 1,
  year: 2025,
  title: 'Desenvolvimento de Sistemas',
  institution: 'Instituição de Teste',
  period: '2023 — 2025',
  duration: '2 anos',
  image: '/certificate.webp',
  description: ['Desenvolvimento de aplicações', 'Programação Web'],
};

const createProps = (overrides = {}) => ({
  certificate,
  index: 0,
  active: false,
  onHover: jest.fn(),
  onLeave: jest.fn(),
  onClick: jest.fn(),
  ...overrides,
});

describe('EducationItem', () => {
  it('renders the certificate title', () => {
    render(<EducationItem {...createProps()} />);

    expect(
      screen.getByRole('button', {
        name: /Desenvolvimento de Sistemas/,
      }),
    ).toBeInTheDocument();
  });

  it('renders the certificate institution', () => {
    render(<EducationItem {...createProps()} />);

    expect(screen.getByText('Instituição de Teste')).toBeInTheDocument();
  });

  it('renders the certificate period', () => {
    render(<EducationItem {...createProps()} />);

    expect(screen.getByText('2023 — 2025')).toBeInTheDocument();
  });

  it('renders the certificate duration when provided', () => {
    render(<EducationItem {...createProps()} />);

    expect(screen.getByText('2 anos')).toBeInTheDocument();
  });

  it('does not render the duration when it is empty', () => {
    render(
      <EducationItem
        {...createProps({
          certificate: {
            ...certificate,
            duration: '',
          },
        })}
      />,
    );

    expect(screen.queryByText('2 anos')).not.toBeInTheDocument();
    expect(screen.getByText('2023 — 2025')).toBeInTheDocument();
  });

  it('renders the index with two digits', () => {
    render(
      <EducationItem
        {...createProps({
          index: 0,
        })}
      />,
    );

    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('formats indexes greater than nine with two digits', () => {
    render(
      <EducationItem
        {...createProps({
          index: 9,
        })}
      />,
    );

    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('calls onClick when the certificate is clicked', () => {
    const onClick = jest.fn();

    render(
      <EducationItem
        {...createProps({
          onClick,
        })}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Desenvolvimento de Sistemas/,
      }),
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('calls onHover when the mouse enters the certificate', () => {
    const onHover = jest.fn();

    render(
      <EducationItem
        {...createProps({
          onHover,
        })}
      />,
    );

    fireEvent.mouseEnter(
      screen.getByRole('button', {
        name: /Desenvolvimento de Sistemas/,
      }),
    );

    expect(onHover).toHaveBeenCalledTimes(1);
  });

  it('calls onLeave when the mouse leaves the certificate', () => {
    const onLeave = jest.fn();

    render(
      <EducationItem
        {...createProps({
          onLeave,
        })}
      />,
    );

    fireEvent.mouseLeave(
      screen.getByRole('button', {
        name: /Desenvolvimento de Sistemas/,
      }),
    );

    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('calls onHover when the certificate receives focus', () => {
    const onHover = jest.fn();

    render(
      <EducationItem
        {...createProps({
          onHover,
        })}
      />,
    );

    const button = screen.getByRole('button', {
      name: /Desenvolvimento de Sistemas/,
    });

    fireEvent.focus(button);

    expect(onHover).toHaveBeenCalledTimes(1);
  });

  it('calls onLeave when the certificate loses focus', () => {
    const onLeave = jest.fn();

    render(
      <EducationItem
        {...createProps({
          onLeave,
        })}
      />,
    );

    const button = screen.getByRole('button', {
      name: /Desenvolvimento de Sistemas/,
    });

    fireEvent.blur(button);

    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('renders the active state when active is true', () => {
    render(
      <EducationItem
        {...createProps({
          active: true,
        })}
      />,
    );

    const button = screen.getByRole('button', {
      name: /Desenvolvimento de Sistemas/,
    });

    expect(button).toHaveClass('opacity-100');

    expect(
      screen.getByText('↗'),
    ).toHaveClass('translate-x-0', 'opacity-100');
  });

  it('renders the inactive state when active is false', () => {
    render(
      <EducationItem
        {...createProps({
          active: false,
        })}
      />,
    );

    const button = screen.getByRole('button', {
      name: /Desenvolvimento de Sistemas/,
    });

    expect(button).toHaveClass('opacity-70');

    expect(
      screen.getByText('↗'),
    ).toHaveClass('-translate-x-2', 'opacity-0');
  });

  it('renders the active indicator when active is true', () => {
    const { container } = render(
      <EducationItem
        {...createProps({
          active: true,
        })}
      />,
    );

    const indicator = container.querySelector(
      '.scale-150.bg-lime-400',
    );

    expect(indicator).toBeInTheDocument();
  });

  it('does not render the active indicator classes when active is false', () => {
    const { container } = render(
      <EducationItem
        {...createProps({
          active: false,
        })}
      />,
    );

    const indicator = container.querySelector(
      '.scale-150.bg-lime-400',
    );

    expect(indicator).not.toBeInTheDocument();
  });

  it('renders the arrow indicator', () => {
    render(<EducationItem {...createProps()} />);

    expect(screen.getByText('↗')).toBeInTheDocument();
  });
});