import { act, render, screen } from '@testing-library/react';

import InitialLoading from '@/components/shared/InitialLoading';

jest.mock('@/components/shared/Loading', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="loading-component">
      Loading Component
    </div>
  ),
}));

describe('InitialLoading', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render Loading initially', () => {
    render(<InitialLoading />);

    expect(
      screen.getByTestId('loading-component'),
    ).toBeInTheDocument();
  });

  it('should remove Loading after 800ms', () => {
    render(<InitialLoading />);

    expect(
      screen.getByTestId('loading-component'),
    ).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(799);
    });

    expect(
      screen.getByTestId('loading-component'),
    ).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1);
    });

    expect(
      screen.queryByTestId('loading-component'),
    ).not.toBeInTheDocument();
  });

  it('should not render Loading after the timer finishes', () => {
    render(<InitialLoading />);

    act(() => {
      jest.advanceTimersByTime(800);
    });

    expect(
      screen.queryByTestId('loading-component'),
    ).not.toBeInTheDocument();
  });

  it('should clear the timer when unmounted', () => {
    const clearTimeoutSpy = jest.spyOn(
      window,
      'clearTimeout',
    );

    const { unmount } = render(<InitialLoading />);

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();

    clearTimeoutSpy.mockRestore();
  });
});