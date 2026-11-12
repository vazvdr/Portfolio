import type { StaticImageData } from 'next/image';
import { cookies } from 'next/headers';

import AngularImage from '@/assets/Angular.webp';
import DevOpsImage from '@/assets/DevOps.webp';
import DockerImage from '@/assets/Docker.webp';
import EstacioImage from '@/assets/Estacio.webp';
import EthicalHackingImage from '@/assets/EthicalHacking.webp';
import GitHubImage from '@/assets/GitHub.webp';
import GitLabImage from '@/assets/GitLab.webp';
import LangchainImage from '@/assets/Langchain.webp';
import LinuxImage from '@/assets/Linux.webp';
import NestjsImage from '@/assets/Nestjs.webp';
import NextjsImage from '@/assets/Nextjs.webp';
import ProficientEnglishImage from '@/assets/Proficient-English.webp';
import Spring from '@/assets/Spring2025.webp';
import ReactImage from '@/assets/React.webp';
import SpringMicrosservice from '@/assets/SpringMicrosservices2025.webp';
import TailwindImage from '@/assets/TailwindCSS.webp';

import en from '@/locales/en.json';
import pt from '@/locales/pt.json';

import EducationInteractive from './EducationInteractive';
import HyperdriveHero from '../ui/hiperdrive-hero';

interface Certificate {
  id: number;
  year: number;
  title: string;
  institution: string;
  period: string;
  duration: string;
  image: StaticImageData;
  description: string[];
}

const images: StaticImageData[] = [
  LangchainImage,
  NextjsImage,
  EthicalHackingImage,
  DevOpsImage,
  NestjsImage,
  AngularImage,
  EstacioImage,
  GitLabImage,
  SpringMicrosservice,
  ReactImage,
  Spring,
  DockerImage,
  ProficientEnglishImage,
  TailwindImage,
  GitHubImage,
  LinuxImage,
];

export default async function EducationTimeline() {
  const cookieStore = await cookies();
  const locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = locale === 'EN' ? en : pt;

  const certificates: Certificate[] = dictionary.education.certificates.map(
    (certificate, index) => ({
      ...certificate,
      image: images[index],
    }),
  );

  return (
    <section className="relative min-h-screen px-6 pb-20 pt-32 md:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-7xl">
        <HyperdriveHero />
        <div className="relative mb-24 overflow-hidden">
          <div className="content-background relative z-10 max-w-3xl">
            <span className="mb-6 block font-medium uppercase tracking-[0.2em]">
              02 — {dictionary.education.label}
            </span>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              {dictionary.education.title.line1}
              <br />
              {dictionary.education.title.line2}
              <br />
              <span className="hero-name-gradient">
                {dictionary.education.title.highlight}
              </span>
            </h1>
          </div>
        </div>
        <EducationInteractive
          certificates={certificates.map((certificate) => ({
            ...certificate,
            image: certificate.image.src,
          }))}
        />
      </div>
    </section>
  );
}