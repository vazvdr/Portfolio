import { fireEvent, render, screen } from '@testing-library/react';

import CertificatePreview from '@/components/education/CertificatePreview';

interface Certificate {
  id: number;
  year: number;
  title: string;
  institution: string;
  period: string;
  duration: string;
  image: string;
  description: string[];
}

const certificate: Certificate = {
  id: 1,
  year: 2025,
  title: 'Desenvolvimento de Sistemas',
  institution: 'Estácio',
  period: '2023 — 2025',
  duration: '2 anos',
  image: '/certificate.webp',
  description: ['Desenvolvimento de aplicações', 'Programação Web'],
};

describe('CertificatePreview', () => {
  it('renders nothing when there is no certificate', () => {
    const { container } = render(
      <CertificatePreview
        certificate={null}
        dialog={false}
        onClose={jest.fn()}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders the dialog with certificate information', () => {
    render(
      <CertificatePreview
        certificate={certificate}
        dialog
        onClose={jest.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Desenvolvimento de Sistemas' }),
    ).toBeInTheDocument();

    expect(screen.getByText('Estácio')).toBeInTheDocument();
    expect(screen.getByText('2025')).toBeInTheDocument();
    expect(screen.getByText('2023 — 2025 • 2 anos')).toBeInTheDocument();

    expect(
      screen.getByText('— Desenvolvimento de aplicações'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('— Programação Web'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('img', { name: 'Desenvolvimento de Sistemas' }),
    ).toHaveAttribute('src', '/certificate.webp');
  });

  it('renders the close button in dialog mode', () => {
    render(
      <CertificatePreview
        certificate={certificate}
        dialog
        onClose={jest.fn()}
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Fechar certificado' }),
    ).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', () => {
    const onClose = jest.fn();

    render(
      <CertificatePreview
        certificate={certificate}
        dialog
        onClose={onClose}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Fechar certificado' }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when clicking the dialog backdrop', () => {
    const onClose = jest.fn();

    const { container } = render(
      <CertificatePreview
        certificate={certificate}
        dialog
        onClose={onClose}
      />,
    );

    const backdrop = container.firstChild;

    fireEvent.click(backdrop as Element);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close the dialog when clicking its content', () => {
    const onClose = jest.fn();

    render(
      <CertificatePreview
        certificate={certificate}
        dialog
        onClose={onClose}
      />,
    );

    fireEvent.click(
      screen.getByRole('heading', {
        name: 'Desenvolvimento de Sistemas',
      }),
    );

    expect(onClose).not.toHaveBeenCalled();
  });

  it('renders the preview when dialog is false', () => {
    render(
      <CertificatePreview
        certificate={certificate}
        dialog={false}
        onClose={jest.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'Desenvolvimento de Sistemas',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('Estácio')).toBeInTheDocument();
    expect(screen.getByText('2025')).toBeInTheDocument();

    expect(
      screen.getByText('— Desenvolvimento de aplicações'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('— Programação Web'),
    ).toBeInTheDocument();
  });

  it('renders the duration only when it is provided', () => {
    const certificateWithoutDuration = {
      ...certificate,
      duration: '',
    };

    render(
      <CertificatePreview
        certificate={certificateWithoutDuration}
        dialog
        onClose={jest.fn()}
      />,
    );

    expect(screen.getByText('2023 — 2025')).toBeInTheDocument();
    expect(screen.queryByText(/2 anos/)).not.toBeInTheDocument();
  });
});