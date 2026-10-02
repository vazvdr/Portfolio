import { projectAssets } from '@/constants/projects';

describe('projectAssets', () => {
it('deve conter sete projetos', () => {
expect(projectAssets).toHaveLength(7);
});

it('todos os projetos devem possuir imagem', () => {
projectAssets.forEach((project) => {
expect(project.image).toBeDefined();
});
});

it('todos os projetos devem possuir tecnologias', () => {
projectAssets.forEach((project) => {
expect(Array.isArray(project.technologies)).toBe(true);
expect(project.technologies.length).toBeGreaterThan(0);
});
});

it('todas as tecnologias devem possuir nome e ícone', () => {
projectAssets.forEach((project) => {
project.technologies.forEach((technology) => {
expect(technology.name).toEqual(expect.any(String));
expect(technology.icon).toEqual(expect.any(String));
});
});
});

it('todos os ícones das tecnologias devem apontar para /icons', () => {
projectAssets.forEach((project) => {
project.technologies.forEach((technology) => {
expect(technology.icon.startsWith('/icons/')).toBe(true);
});
});
});

it('todos os projetos devem possuir GitHub, documentação e website', () => {
projectAssets.forEach((project) => {
expect(project.github).toEqual(expect.any(String));
expect(project.documentation).toEqual(expect.any(String));
expect(project.website).toEqual(expect.any(String));
});
});

it('deve conter o GitHub Analyzer', () => {
expect(projectAssets[0].github).toBe('https://github.com/vazvdr/Github-Analyzer');
expect(projectAssets[0].website).toBe('https://analisadordegithub.vercel.app/');
});

it('deve conter o Praia Cheia', () => {
expect(projectAssets[1].website).toBe('https://praiacheia.com.br');
});

it('deve conter o Class Scheduling', () => {
expect(projectAssets[2].github).toBe('https://github.com/vazvdr/Class-Scheduling');
expect(projectAssets[2].website).toBe('https://class-scheduling.vercel.app/');
});

it('o GitHub Analyzer deve utilizar Next.js', () => {
expect(projectAssets[0].technologies).toContainEqual(
expect.objectContaining({ name: 'Next.js' }),
);
});

it('o GitHub Analyzer deve utilizar Jest', () => {
expect(projectAssets[0].technologies).toContainEqual(
expect.objectContaining({ name: 'Jest' }),
);
});

it('o Praia Cheia deve utilizar React Native', () => {
expect(projectAssets[1].technologies).toContainEqual(
expect.objectContaining({ name: 'React Native' }),
);
});

it('o Praia Cheia deve utilizar Kubernetes', () => {
expect(projectAssets[1].technologies).toContainEqual(
expect.objectContaining({ name: 'Kubernetes' }),
);
});

it('o Class Scheduling deve utilizar Spring', () => {
expect(projectAssets[2].technologies).toContainEqual(
expect.objectContaining({ name: 'Spring' }),
);
});

it('todos os websites publicados devem utilizar HTTPS', () => {
projectAssets.forEach((project) => {
if (project.website !== '#') {
expect(project.website.startsWith('https://')).toBe(true);
}
});
});
});
