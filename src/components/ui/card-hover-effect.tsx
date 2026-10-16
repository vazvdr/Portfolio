
import Image from 'next/image';
import type { StaticImageData } from 'next/image';

type HoverEffectItem = {
  title: string;
  description: string;
  image: StaticImageData;
};

interface HoverEffectProps {
  items: HoverEffectItem[];
  className?: string;
}

export function HoverEffect({ items, className = '' }: HoverEffectProps) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <div key={item.title} className="group relative p-2">
          <span
            aria-hidden="true"
            className="skills-card-hover pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
          <div className="skills-card relative z-10 flex flex-col overflow-hidden rounded-2xl">
            <Image
              src={item.image}
              alt=""
              fill
              preload={index === 0}
              quality={75}
              sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 48px), calc(33.333vw - 48px)"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 z-[1] bg-black/70" />
            <div className="pointer-events-none relative z-10 p-6 md:p-7">
              <span className="mb-4 block font-semibold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-5 font-semibold">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
