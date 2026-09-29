import { worksStacks, worksWebsites } from '@/constants/works';
import { getDictionary } from '@/lib/i18n';

import WorkExperienceCard from './WorkExperienceCard';

interface WorksListProps {
  dictionary: ReturnType<typeof getDictionary>;
}

export default function WorksList({ dictionary }: WorksListProps) {
  return (
    <div className="flex flex-col gap-2">
      {dictionary.works.experiences.map((experience, index) => (
        <WorkExperienceCard
          key={experience.number}
          experience={experience}
          website={worksWebsites[index]}
          stacks={worksStacks[index]}
          dictionary={dictionary}
        />
      ))}
    </div>
  );
}