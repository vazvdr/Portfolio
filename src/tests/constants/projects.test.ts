
import { projectAssets } from '@/constants/projects';

describe('projectAssets', () => {
  it('todos os projetos devem possuir tecnologias', () => {
    projectAssets.forEach((project) => {
      expect(Array.isArray(project.technologies)).toBe(true);
      expect(project.technologies.length).toBeGreaterThan(0);
    });
  });

  it('todas as tecnologias devem possuir nome', () => {
    projectAssets.forEach((project) => {
      project.technologies.forEach((technology) => {
        expect(technology.name).toEqual(expect.any(String));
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
    const project = projectAssets.find(
      (project) =>
        project.github === 'https://github.com/vazvdr/Github-Analyzer',
    );

    expect(project).toBeDefined();
    expect(project?.website).toBe(
      'https://analisadordegithub.vercel.app/',
    );
  });

  it('deve conter o Praia Cheia', () => {
    const project = projectAssets.find(
      (project) => project.website === 'https://praiacheia.com.br',
    );

    expect(project).toBeDefined();
  });

  it('deve conter o Class Scheduling', () => {
    const project = projectAssets.find(
      (project) =>
        project.github === 'https://github.com/vazvdr/Class-Scheduling',
    );

    expect(project).toBeDefined();
    expect(project?.website).toBe(
      'https://class-scheduling.vercel.app/',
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
