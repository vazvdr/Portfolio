import { act, render, screen } from '@testing-library/react';

import Loading from '@/components/shared/Loading';

jest.mock('next/image', () => ({
    __esModule: true,
    default: ({
        src,
        alt,
        priority: _priority,
        ...props
    }: {
        src: string | { src: string };
        alt: string;
        priority?: boolean;
    }) => (
        <img
            src={typeof src === 'object' ? src.src : src}
            alt={alt}
            {...props}
        />
    ),
}));

describe('Loading', () => {
    let animationFrameCallback:
        | FrameRequestCallback
        | undefined;

    beforeEach(() => {
        animationFrameCallback = undefined;

        jest.spyOn(performance, 'now').mockReturnValue(1000);

        jest
            .spyOn(window, 'requestAnimationFrame')
            .mockImplementation((callback) => {
                animationFrameCallback = callback;
                return 1;
            });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should render the loading screen', () => {
        render(<Loading />);

        expect(
            screen.getByAltText('Vanderson'),
        ).toBeInTheDocument();

        expect(
            screen.getByText('Loading'),
        ).toBeInTheDocument();
    });

    it('should render the progress bar with 0% initially', () => {
        const { container } = render(<Loading />);

        const progressBar = container.querySelector(
            'div[style]',
        );

        expect(progressBar).toBeInTheDocument();
        expect(progressBar).toHaveStyle({
            width: '0%',
        });
    });

    it('should start the progress animation', () => {
        const requestAnimationFrameSpy = jest.spyOn(
            window,
            'requestAnimationFrame',
        );

        render(<Loading />);

        expect(
            requestAnimationFrameSpy,
        ).toHaveBeenCalledTimes(1);
    });

    it('should update the progress during the animation', () => {
        const { container } = render(<Loading />);

        expect(animationFrameCallback).toBeDefined();

        jest
            .spyOn(performance, 'now')
            .mockReturnValue(1400);

        act(() => {
            animationFrameCallback!(1400);
        });

        const progressBar = container.querySelector(
            'div[style]',
        );

        expect(progressBar).toHaveStyle({
            width: '50%',
        });
    });

    it('should request another frame while progress is below 100%', () => {
        const requestAnimationFrameSpy = jest.spyOn(
            window,
            'requestAnimationFrame',
        );

        render(<Loading />);

        jest
            .spyOn(performance, 'now')
            .mockReturnValue(1400);

        act(() => {
            animationFrameCallback!(1400);
        });

        expect(
            requestAnimationFrameSpy,
        ).toHaveBeenCalledTimes(2);
    });

    it('should reach 100% when the animation duration finishes', () => {
        const { container } = render(<Loading />);

        expect(animationFrameCallback).toBeDefined();

        jest
            .spyOn(performance, 'now')
            .mockReturnValue(1800);

        act(() => {
            animationFrameCallback!(1800);
        });

        const progressBar = container.querySelector(
            'div[style]',
        );

        expect(progressBar).toHaveStyle({
            width: '100%',
        });
    });

    it('should not request another frame after reaching 100%', () => {
        const requestAnimationFrameSpy = jest.spyOn(
            window,
            'requestAnimationFrame',
        );

        render(<Loading />);

        jest
            .spyOn(performance, 'now')
            .mockReturnValue(1800);

        act(() => {
            animationFrameCallback!(1800);
        });

        expect(
            requestAnimationFrameSpy,
        ).toHaveBeenCalledTimes(1);
    });
});