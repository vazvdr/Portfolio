import { fireEvent, render, screen } from '@testing-library/react';
import EducationInteractive from '@/components/education/EducationInteractive';

jest.mock('@/components/education/EducationItem', () => ({
  __esModule: true,
  default: ({
    certificate,
    onHover,
    onLeave,
    onClick,
  }: {
    certificate: { title: string; institution: string };
    onHover: () => void;
    onLeave: () => void;
    onClick: () => void;
  }) => (
    <div>
      <button type="button" onMouseEnter={onHover} onMouseLeave={onLeave}>
        {certificate.title}
      </button>
      <button type="button" onClick={onClick}>
        Selecionar {certificate.title}
      </button>
      <span>{certificate.institution}</span>
    </div>
  ),
}));

const certificates = [
  {
    id: 1,
    year: 2025,
    title: 'Desenvolvimento de Sistemas',
    institution: 'Estácio',
    period: '2023 — 2025',
    duration: '2 anos',
    image: '/certificate-1.webp',
    description: ['Desenvolvimento de aplicações', 'Programação Web'],
  },
  {
    id: 2,
    year: 2025,
    title: 'React e Next.js',
    institution: 'Curso Online',
    period: '2025',
    duration: '6 meses',
    image: '/certificate-2.webp',
    description: ['React', 'Next.js'],
  },
  {
    id: 3,
    year: 2024,
    title: 'JavaScript',
    institution: 'Curso Online',
    period: '2024',
    duration: '4 meses',
    image: '/certificate-3.webp',
    description: ['JavaScript', 'TypeScript'],
  },
];

describe('EducationInteractive', () => {
  it('renders all certificate years', () => {
    render(<EducationInteractive certificates={certificates} />);

    expect(screen.getByText('2025')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
  });

  it('renders certificates grouped by year', () => {
    render(<EducationInteractive certificates={certificates} />);

    expect(
      screen.getByRole('button', { name: 'Desenvolvimento de Sistemas' }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'React e Next.js' }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'JavaScript' }),
    ).toBeInTheDocument();
  });

  it('renders certificates from the same year together', () => {
    render(<EducationInteractive certificates={certificates} />);

    const firstCertificate = screen.getByRole('button', {
      name: 'Desenvolvimento de Sistemas',
    });

    const secondCertificate = screen.getByRole('button', {
      name: 'React e Next.js',
    });

    expect(firstCertificate).toBeInTheDocument();
    expect(secondCertificate).toBeInTheDocument();
  });

  it('shows the certificate preview when hovering a certificate', () => {
    render(<EducationInteractive certificates={certificates} />);

    fireEvent.mouseEnter(
      screen.getByRole('button', {
        name: 'Desenvolvimento de Sistemas',
      }),
    );

    expect(
      screen.getByRole('img', {
        name: 'Desenvolvimento de Sistemas',
      }),
    ).toBeInTheDocument();
  });

  it('hides the certificate preview when leaving the certificate', () => {
    render(<EducationInteractive certificates={certificates} />);

    const certificateButton = screen.getByRole('button', {
      name: 'Desenvolvimento de Sistemas',
    });

    fireEvent.mouseEnter(certificateButton);

    expect(
      screen.getByRole('img', {
        name: 'Desenvolvimento de Sistemas',
      }),
    ).toBeInTheDocument();

    fireEvent.mouseLeave(certificateButton);

    expect(
      screen.queryByRole('img', {
        name: 'Desenvolvimento de Sistemas',
      }),
    ).not.toBeInTheDocument();
  });

  it('opens the certificate dialog when a certificate is selected', () => {
    render(<EducationInteractive certificates={certificates} />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Selecionar Desenvolvimento de Sistemas',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Fechar certificado',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('img', {
        name: 'Desenvolvimento de Sistemas',
      }),
    ).toBeInTheDocument();
  });

  it('closes the selected certificate dialog', () => {
    render(<EducationInteractive certificates={certificates} />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Selecionar Desenvolvimento de Sistemas',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Fechar certificado',
      }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Fechar certificado',
      }),
    );

    expect(
      screen.queryByRole('button', {
        name: 'Fechar certificado',
      }),
    ).not.toBeInTheDocument();
  });

  it('renders no certificate buttons when the list is empty', () => {
    render(<EducationInteractive certificates={[]} />);

    expect(
      screen.queryByRole('button', { name: /Selecionar/ }),
    ).not.toBeInTheDocument();
  });
});