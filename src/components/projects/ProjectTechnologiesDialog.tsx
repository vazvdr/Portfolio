'use client';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface ProjectTechnology {
    name: string;
    icon: string;
}

interface ProjectTechnologiesDialogProps {
    projectTitle: string;
    technologies: ProjectTechnology[];
    label: string;
    technologiesLabel: string;
}

export default function ProjectTechnologiesDialog({
    projectTitle,
    technologies,
    label,
    technologiesLabel,
}: ProjectTechnologiesDialogProps) {
    return (
        <Dialog>
            <DialogTrigger className="rounded-full px-4 py-2 font-semibold transition-all duration-300 cursor-pointer">
                {technologiesLabel}
            </DialogTrigger>
            <DialogContent className="content-background max-h-[100vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-semibold">
                        {projectTitle}
                    </DialogTitle>
                    <p className="text-sm font-semibold opacity-70">{label}</p>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-3">
                    {technologies.map((technology) => (
                        <div
                            key={technology.name}
                            className="flex items-center gap-2 rounded-xl border border-border p-3">
                            <Image
                                src={technology.icon}
                                alt={technology.name}
                                width={24}
                                height={24}
                                className="h-4 w-4 object-contain" />
                            <span className="text-sm font-semibold">{technology.name}</span>
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
}