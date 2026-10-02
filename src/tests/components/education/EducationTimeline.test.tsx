import { render, screen } from '@testing-library/react';
import EducationTimeline from '@/components/education/EducationTimeline';

jest.mock('next/headers', () => ({
  cookies: jest.fn(),
}));

jest.mock('@/components/education/EducationInteractive', () => ({
  __esModule: true,
  default: ({
    certificates,
  }: {
    certificates: Array<{
      id: number;
      title: string;
      institution: string;
      image: string;
    }>;
  }) => (
    <div data-testid="education-interactive">
      {certificates.map((certificate) => (
        <div key={certificate.id} data-testid="certificate">
          <span>{certificate.title}</span>
          <span>{certificate.institution}</span>
          <span data-testid={`certificate-image-${certificate.id}`}>
            {certificate.image}
          </span>
        </div>
      ))}
    </div>
  ),
}));

jest.mock('@/components/ui/hiperdrive-hero', () => ({
  __esModule: true,
  default: () => <div data-testid="hyperdrive-hero" />,
}));

jest.mock('@/locales/pt.json', () => ({
  __esModule: true,
  default: {
    education: {
      label: 'Educação',
      title: {
        line1: 'Minha',
        line2: 'trajetória',
        highlight: 'acadêmica',
      },
      certificates: [
        {
          id: 1,
          year: 2025,
          title: 'Certificado React',
          institution: 'Instituição Teste',
          period: '2025',
          duration: '6 meses',
          description: ['React', 'TypeScript'],
        },
        {
          id: 2,
          year: 2024,
          title: 'Certificado Docker',
          institution: 'Outra Instituição',
          period: '2024',
          duration: '4 meses',
          description: ['Docker', 'Containers'],
        },
      ],
    },
  },
}));

jest.mock('@/locales/en.json', () => ({
  __esModule: true,
  default: {
    education: {
      label: 'Education',
      title: {
        line1: 'My',
        line2: 'learning',
        highlight: 'journey',
      },
      certificates: [
        {
          id: 1,
          year: 2025,
          title: 'React Certificate',
          institution: 'Test Institution',
          period: '2025',
          duration: '6 months',
          description: ['React', 'TypeScript'],
        },
        {
          id: 2,
          year: 2024,
          title: 'Docker Certificate',
          institution: 'Another Institution',
          period: '2024',
          duration: '4 months',
          description: ['Docker', 'Containers'],
        },
      ],
    },
  },
}));

import { cookies } from 'next/headers';

const mockCookies = cookies as jest.MockedFunction<typeof cookies>;

describe('EducationTimeline', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the Portuguese dictionary by default', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText(/02 — Educação/)).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /Minha\s+trajetória\s+acadêmica/,
      }),
    ).toBeInTheDocument();
  });

  it('renders the English dictionary when the locale cookie is EN', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue({ value: 'EN' }),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText(/02 — Education/)).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /My\s+learning\s+journey/,
      }),
    ).toBeInTheDocument();
  });

  it('falls back to Portuguese for unsupported locale values', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue({ value: 'ES' }),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText(/02 — Educação/)).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /Minha\s+trajetória\s+acadêmica/,
      }),
    ).toBeInTheDocument();
  });

  it('falls back to Portuguese when the locale cookie is missing', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText(/02 — Educação/)).toBeInTheDocument();
  });

  it('renders the HyperdriveHero component', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByTestId('hyperdrive-hero')).toBeInTheDocument();
  });

  it('renders the EducationInteractive component', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    expect(
      screen.getByTestId('education-interactive'),
    ).toBeInTheDocument();
  });

  it('passes the certificates to EducationInteractive', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    const certificates = screen.getAllByTestId('certificate');

    expect(certificates).toHaveLength(2);
    expect(screen.getByText('Certificado React')).toBeInTheDocument();
    expect(screen.getByText('Certificado Docker')).toBeInTheDocument();
  });

  it('passes an image to every certificate', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    const firstImage = screen.getByTestId('certificate-image-1');
    const secondImage = screen.getByTestId('certificate-image-2');

    expect(firstImage.textContent).toBeTruthy();
    expect(secondImage.textContent).toBeTruthy();
  });

  it('uses the English certificates when the locale is EN', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue({ value: 'EN' }),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText('React Certificate')).toBeInTheDocument();
    expect(screen.getByText('Docker Certificate')).toBeInTheDocument();
    expect(screen.getByText('Test Institution')).toBeInTheDocument();
  });

  it('renders the education section heading', async () => {
    mockCookies.mockResolvedValue({
      get: jest.fn().mockReturnValue(undefined),
    } as never);

    render(await EducationTimeline());

    expect(screen.getByText(/02 — Educação/)).toBeInTheDocument();
  });
});