import { render, screen } from '@testing-library/react';

import AboutImage from '@/components/about/AboutImage';

describe('AboutImage', () => {
  it('renders the about image with the correct alt text', () => {
    render(<AboutImage />);

    expect(
      screen.getByAltText('Vanderson, desenvolvedor FullStack e Mobile'),
    ).toBeInTheDocument();
  });

  it('renders an image element', () => {
    render(<AboutImage />);

    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('renders the image inside the about image container', () => {
    const { container } = render(<AboutImage />);

    const imageContainer = container.querySelector(
      '.relative.flex.h-\\[520px\\]',
    );

    expect(imageContainer).toBeInTheDocument();
  });
});