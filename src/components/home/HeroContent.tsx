'use client';

import Typewriter from '@/components/home/Typewriter';
import HeroActions from '@/components/home/HeroActions';
import SocialLinks from '@/components/home/SocialLinks';
import { Cover } from '@/components/ui/cover';

interface HeroContentProps {
  dictionary: any;
  experience: string;
}

export default function HeroContent({
  dictionary,
  experience,
}: HeroContentProps) {
  return (
    <div className="content-background flex w-full max-w-4xl flex-col items-center text-center">
      <h1 className="hero-text-gradient text-4xl font-medium tracking-[-0.05em] md:text-6xl lg:text-7xl">
        {dictionary.hero.greeting}{' '}

        <Cover className="hero-name-gradient ml-2 mr-2 font-semibold">
          {dictionary.hero.name} 
        </Cover>
      </h1>

      <Typewriter />

      <p className="hero-description mt-2 max-w-2xl text-lg font-semibold leading-relaxed">
        {dictionary.hero.experiencePrefix}
        <strong className="hero-description-highlight ml-2 mr-2 font-bold">
          {experience}
        </strong>
        {dictionary.hero.description}
      </p>

      <HeroActions dictionary={dictionary} />
      <SocialLinks dictionary={dictionary} />
    </div>
  );
}