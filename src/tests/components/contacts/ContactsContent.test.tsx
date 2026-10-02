import { render, screen } from '@testing-library/react';

import ContactsContent from '@/components/contacts/ContactsContent';

jest.mock('@/components/contacts/ContactCard', () => ({
  __esModule: true,
  default: ({
    number,
    name,
    description,
    href,
    icon,
  }: {
    number: string;
    name: string;
    description: string;
    href: string;
    icon: React.ReactNode;
  }) => (
    <div data-testid="contact-card">
      <span data-testid="contact-number">{number}</span>
      <span data-testid="contact-name">{name}</span>
      <span data-testid="contact-description">{description}</span>
      <a href={href}>{name}</a>
      <span data-testid={`contact-icon-${name}`}>{icon}</span>
    </div>
  ),
}));

const contacts = [
  {
    name: 'LinkedIn',
    description: 'Conecte-se comigo',
    href: 'https://www.linkedin.com/in/example',
    type: 'linkedin' as const,
  },
  {
    name: 'GitHub',
    description: 'Veja meus projetos',
    href: 'https://github.com/example',
    type: 'github' as const,
  },
  {
    name: 'Instagram',
    description: 'Acompanhe meu trabalho',
    href: 'https://instagram.com/example',
    type: 'instagram' as const,
  },
  {
    name: 'WhatsApp',
    description: 'Entre em contato',
    href: 'https://wa.me/5511999999999',
    type: 'whatsapp' as const,
  },
];

describe('ContactsContent', () => {
  it('renders all contact cards', () => {
    render(<ContactsContent contacts={contacts} />);

    expect(screen.getAllByTestId('contact-card')).toHaveLength(4);
  });

  it('renders each contact with the correct data', () => {
    render(<ContactsContent contacts={contacts} />);

    expect(screen.getAllByTestId('contact-name')[0]).toHaveTextContent(
      'LinkedIn',
    );
    expect(
      screen.getAllByTestId('contact-description')[0],
    ).toHaveTextContent('Conecte-se comigo');

    expect(screen.getAllByTestId('contact-name')[1]).toHaveTextContent(
      'GitHub',
    );
    expect(
      screen.getAllByTestId('contact-description')[1],
    ).toHaveTextContent('Veja meus projetos');

    expect(screen.getAllByTestId('contact-name')[2]).toHaveTextContent(
      'Instagram',
    );
    expect(
      screen.getAllByTestId('contact-description')[2],
    ).toHaveTextContent('Acompanhe meu trabalho');

    expect(screen.getAllByTestId('contact-name')[3]).toHaveTextContent(
      'WhatsApp',
    );
    expect(
      screen.getAllByTestId('contact-description')[3],
    ).toHaveTextContent('Entre em contato');
  });

  it('generates sequential numbers with two digits', () => {
    render(<ContactsContent contacts={contacts} />);

    const numbers = screen.getAllByTestId('contact-number');

    expect(numbers[0]).toHaveTextContent('01');
    expect(numbers[1]).toHaveTextContent('02');
    expect(numbers[2]).toHaveTextContent('03');
    expect(numbers[3]).toHaveTextContent('04');
  });

  it('passes the correct href to each contact card', () => {
    render(<ContactsContent contacts={contacts} />);

    expect(
      screen.getByRole('link', { name: 'LinkedIn' }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/example');

    expect(
      screen.getByRole('link', { name: 'GitHub' }),
    ).toHaveAttribute('href', 'https://github.com/example');

    expect(
      screen.getByRole('link', { name: 'Instagram' }),
    ).toHaveAttribute('href', 'https://instagram.com/example');

    expect(
      screen.getByRole('link', { name: 'WhatsApp' }),
    ).toHaveAttribute('href', 'https://wa.me/5511999999999');
  });

  it('renders an SVG icon for each contact', () => {
    render(<ContactsContent contacts={contacts} />);

    const cards = screen.getAllByTestId('contact-card');

    cards.forEach((card) => {
      expect(card.querySelector('svg')).toBeInTheDocument();
    });
  });

  it('renders the correct number of SVG icons', () => {
    render(<ContactsContent contacts={contacts} />);

    expect(document.querySelectorAll('svg')).toHaveLength(4);
  });

  it('renders no cards when the contacts array is empty', () => {
    render(<ContactsContent contacts={[]} />);

    expect(screen.queryByTestId('contact-card')).not.toBeInTheDocument();
  });

  it('preserves the order of the contacts array', () => {
    render(<ContactsContent contacts={contacts} />);

    const names = screen.getAllByTestId('contact-name');

    expect(names[0]).toHaveTextContent('LinkedIn');
    expect(names[1]).toHaveTextContent('GitHub');
    expect(names[2]).toHaveTextContent('Instagram');
    expect(names[3]).toHaveTextContent('WhatsApp');
  });
});