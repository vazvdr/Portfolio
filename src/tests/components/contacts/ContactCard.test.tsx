import { render, screen } from '@testing-library/react';
import ContactCard from '@/components/contacts/ContactCard';

describe('ContactCard', () => {
  const contact = {
    number: '01',
    name: 'GitHub',
    description: 'Veja meus projetos',
    href: 'https://github.com/example',
    icon: <span data-testid="contact-icon">GitHub Icon</span>,
  };

  it('renders the contact number', () => {
    render(<ContactCard {...contact} />);

    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders the contact name', () => {
    render(<ContactCard {...contact} />);

    expect(screen.getByRole('heading', { name: 'GitHub' })).toBeInTheDocument();
  });

  it('renders the contact description', () => {
    render(<ContactCard {...contact} />);

    expect(screen.getByText('Veja meus projetos')).toBeInTheDocument();
  });

  it('renders the provided icon', () => {
    render(<ContactCard {...contact} />);

    expect(screen.getByTestId('contact-icon')).toBeInTheDocument();
    expect(screen.getByText('GitHub Icon')).toBeInTheDocument();
  });

  it('renders the contact link with the correct href', () => {
    render(<ContactCard {...contact} />);

    const link = screen.getByRole('link', { name: /GitHub Veja meus projetos/ });

    expect(link).toHaveAttribute('href', 'https://github.com/example');
  });

  it('opens the contact link in a new tab', () => {
    render(<ContactCard {...contact} />);

    const link = screen.getByRole('link', { name: /GitHub Veja meus projetos/ });

    expect(link).toHaveAttribute('target', '_blank');
  });

  it('uses noopener noreferrer for external links', () => {
    render(<ContactCard {...contact} />);

    const link = screen.getByRole('link', { name: /GitHub Veja meus projetos/ });

    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the arrow indicator', () => {
    render(<ContactCard {...contact} />);

    expect(screen.getByText('↗')).toBeInTheDocument();
  });

  it('renders correctly with different contact data', () => {
    render(
      <ContactCard
        number="02"
        name="LinkedIn"
        description="Conecte-se comigo"
        href="https://linkedin.com/example"
        icon={<span data-testid="linkedin-icon">LinkedIn Icon</span>}
      />,
    );

    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByText('Conecte-se comigo')).toBeInTheDocument();
    expect(screen.getByTestId('linkedin-icon')).toBeInTheDocument();

    const link = screen.getByRole('link', {
      name: /LinkedIn Conecte-se comigo/,
    });

    expect(link).toHaveAttribute('href', 'https://linkedin.com/example');
  });
});