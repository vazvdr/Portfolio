import { skillImages } from '@/constants/skills';

describe('skillImages', () => {
it('deve conter sete imagens de habilidades', () => {
expect(skillImages).toHaveLength(7);
});

it('todas as imagens devem estar definidas', () => {
skillImages.forEach((image) => {
expect(image).toBeDefined();
});
});

it('não deve conter valores nulos ou indefinidos', () => {
expect(skillImages.every(Boolean)).toBe(true);
});
});
