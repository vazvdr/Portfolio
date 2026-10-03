import { render, screen } from '@testing-library/react';
import { contactLinks } from '@/constants/contacts';

import ContactPage from '@/app/contacts/page';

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

jest.mock('@/components/contacts/ContactsHeader', () => ({
  __esModule: true,
  default: () => <div data-testid="contacts-header">ContactsHeader</div>,
}));

jest.mock('@/components/contacts/ContactsContent', () => ({
  __esModule: true,
  default: ({
    contacts,
  }: {
    contacts: Array<{
      type: string;
      href: string;
    }>;
  }) => (
    <div data-testid="contacts-content">
      {contacts.map((contact) => (
        <span key={contact.type} data-testid={`contact-${contact.type}`}>
          {contact.href}
        </span>
      ))}
    </div>
  ),
}));

const { cookies } = jest.requireMock('next/headers') as {
  cookies: jest.Mock;
};

describe('ContactPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cookies.mockResolvedValue({
      get: jest.fn(() => undefined),
    });
  });

  it('should render the contacts page in Portuguese by default', async () => {
    render(await ContactPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header PT');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer PT');
  });

  it('should render the contacts page in English when the cookie is EN', async () => {
    cookies.mockResolvedValue({
      get: jest.fn(() => ({ value: 'EN' })),
    });

    render(await ContactPage());

    expect(screen.getByTestId('header')).toHaveTextContent('Header EN');
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer EN');
  });

  it('should render the main contacts page components', async () => {
    render(await ContactPage());

    expect(screen.getByTestId('hyperdrive')).toBeInTheDocument();
    expect(screen.getByTestId('button-top')).toBeInTheDocument();
    expect(screen.getByTestId('contacts-header')).toBeInTheDocument();
    expect(screen.getByTestId('contacts-content')).toBeInTheDocument();
  });

  it('should pass the contact links to ContactsContent', async () => {
    render(await ContactPage());

    expect(screen.getByTestId('contact-linkedin')).toHaveTextContent(
      contactLinks[0],
    );
    expect(screen.getByTestId('contact-github')).toHaveTextContent(
      contactLinks[1],
    );
    expect(screen.getByTestId('contact-instagram')).toHaveTextContent(
      contactLinks[2],
    );
    expect(screen.getByTestId('contact-whatsapp')).toHaveTextContent(
      contactLinks[3],
    );
  });
});