import ProjectCard from '@/components/projects/ProjectCard';

interface ProjectsGridProps {
  projects: any[];
  dictionary: any;
}

export default function ProjectsGrid({
  projects,
  dictionary,
}: ProjectsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.number}
          project={project}
          dictionary={dictionary}
        />
      ))}
    </div>
  );
}