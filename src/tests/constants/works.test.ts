import { worksStacks, worksWebsites } from '@/constants/works';

describe('worksStacks', () => {
it('deve conter três conjuntos de tecnologias', () => {
expect(worksStacks).toHaveLength(3);
});

it('todos os conjuntos devem possuir tecnologias', () => {
worksStacks.forEach((stack) => {
expect(Array.isArray(stack)).toBe(true);
expect(stack.length).toBeGreaterThan(0);
});
});

it('todas as tecnologias devem possuir nome e ícone', () => {
worksStacks.forEach((stack) => {
stack.forEach((technology) => {
expect(technology.name).toEqual(expect.any(String));
expect(technology.icon).toEqual(expect.any(String));
});
});
});

it('todos os ícones devem apontar para /icons', () => {
worksStacks.forEach((stack) => {
stack.forEach((technology) => {
expect(technology.icon.startsWith('/icons/')).toBe(true);
});
});
});

it('o primeiro stack deve conter React', () => {
expect(worksStacks[0]).toContainEqual(
expect.objectContaining({ name: 'React' }),
);
});

it('o primeiro stack deve conter React Native', () => {
expect(worksStacks[0]).toContainEqual(
expect.objectContaining({ name: 'React Native' }),
);
});

it('o primeiro stack deve conter NestJS', () => {
expect(worksStacks[0]).toContainEqual(
expect.objectContaining({ name: 'NestJS' }),
);
});

it('o primeiro stack deve conter Kubernetes', () => {
expect(worksStacks[0]).toContainEqual(
expect.objectContaining({ name: 'Kubernetes' }),
);
});

it('o segundo stack deve conter Next.js', () => {
expect(worksStacks[1]).toContainEqual(
expect.objectContaining({ name: 'Next.js' }),
);
});

it('o segundo stack deve conter TypeScript', () => {
expect(worksStacks[1]).toContainEqual(
expect.objectContaining({ name: 'TypeScript' }),
);
});

it('o segundo stack deve conter Jest', () => {
expect(worksStacks[1]).toContainEqual(
expect.objectContaining({ name: 'Jest' }),
);
});

it('o segundo stack deve conter AWS', () => {
expect(worksStacks[1]).toContainEqual(
expect.objectContaining({ name: 'AWS' }),
);
});

it('o terceiro stack deve conter Next.js', () => {
expect(worksStacks[2]).toContainEqual(
expect.objectContaining({ name: 'Next.js' }),
);
});

it('nenhuma tecnologia deve possuir nome vazio', () => {
worksStacks.forEach((stack) => {
stack.forEach((technology) => {
expect(technology.name.trim()).not.toBe('');
});
});
});
});

describe('worksWebsites', () => {
it('deve conter três entradas', () => {
expect(worksWebsites).toHaveLength(3);
});

it('deve possuir o website do Praia Cheia', () => {
expect(worksWebsites[0]).toBe('https://praiacheia.com.br');
});

it('deve possuir o website do portfólio', () => {
expect(worksWebsites[1]).toBe('https://www.vanderson-dev.com');
});

it('a terceira entrada deve ser undefined', () => {
expect(worksWebsites[2]).toBeUndefined();
});

it('todos os websites definidos devem utilizar HTTPS', () => {
worksWebsites.forEach((website) => {
if (website) {
expect(website.startsWith('https://')).toBe(true);
}
});
});
});
