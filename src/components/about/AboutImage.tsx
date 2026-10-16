import Image from 'next/image';

import punkImage from '@/assets/Foto.webp';

export default function AboutImage() {
  return (
    <div className="relative flex h-[520px] w-full items-center justify-center px-6 pb-16 pt-4 md:h-[calc(75vh)] md:w-[42%] 
    md:mr-[5%] md:items-start md:px-0 md:pb-0 md:pt-20 lg:pt-28 lg:mr-[0%]">
      <div className="relative mt-12 lg:mt-6 max-h-full max-w-full overflow-hidden rounded-lg">
        <Image
          src={punkImage}
          alt="Vanderson, desenvolvedor FullStack e Mobile"
          priority
          className="h-auto max-h-[520px] w-auto max-w-full rounded-lg object-contain"
        />
      </div>
    </div>
  );
}