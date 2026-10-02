import { act, render, screen } from '@testing-library/react';

import Typewriter from '@/components/home/Typewriter';

describe('Typewriter', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });
  const advanceTyping = (characters: number) => {
    for (let index = 0; index < characters; index += 1) {
      act(() => {
        jest.advanceTimersByTime(85);
      });
    }
  };
  const advanceDeleting = (characters: number) => {
    for (let index = 0; index < characters; index += 1) {
      act(() => {
        jest.advanceTimersByTime(45);
      });
    }
  };
  it('renders the typewriter container and cursor', () => {
    render(<Typewriter />);
    expect(screen.getByText('_')).toBeInTheDocument();
    expect(screen.getByText('_')).toHaveClass('animate-pulse');
  });
  it('starts typing the first role', () => {
    render(<Typewriter />);
    act(() => {
      jest.advanceTimersByTime(85);
    });
    expect(screen.getByText(/S/)).toBeInTheDocument();
  });
  it('types the complete first role', () => {
    render(<Typewriter />);
    advanceTyping('Software Architect'.length);
    expect(screen.getByText(/Software Architect/)).toBeInTheDocument();
  });
  it('starts deleting the first role after the delay', () => {
    render(<Typewriter />);
    advanceTyping('Software Architect'.length);
    act(() => {
      jest.advanceTimersByTime(1400);
    });
    advanceDeleting(1);
    expect(screen.getByText(/Software Architec/)).toBeInTheDocument();
  });
  it('moves to the next role after deleting the current role', () => {
    render(<Typewriter />);
    advanceTyping('Software Architect'.length);
    act(() => {
      jest.advanceTimersByTime(1400);
    });
    advanceDeleting('Software Architect'.length);
    act(() => {
      jest.advanceTimersByTime(85);
    });
    expect(screen.getByText(/F/)).toBeInTheDocument();
  });
});