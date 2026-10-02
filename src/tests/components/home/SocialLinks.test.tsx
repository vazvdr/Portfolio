import { render, screen } from '@testing-library/react';

import SocialLinks from '@/components/home/SocialLinks';

describe('SocialLinks', () => {
  it('renders all social links', () => {
    render(<SocialLinks />);

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
  });

  it('uses the correct URLs', () => {
    render(<SocialLinks />);

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/vanderson-de-azevedo/',
    );

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/vazvdr',
    );

    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/vanderson.tech',
    );
  });

  it('opens social links in a new tab securely', () => {
    render(<SocialLinks />);

    const links = screen.getAllByRole('link');

    links.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('has accessible labels and titles', () => {
    render(<SocialLinks />);

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('title', 'LinkedIn');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('title', 'GitHub');
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('title', 'Instagram');
  });
});