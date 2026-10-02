import { contactLinks } from '@/constants/contacts';

describe('contactLinks', () => {
it('deve conter quatro links de contato', () => {
expect(contactLinks).toHaveLength(4);
});

it('todos os contatos devem ser strings', () => {
expect(contactLinks.every((link) => typeof link === 'string')).toBe(true);
});

it('deve conter o LinkedIn', () => {
expect(contactLinks).toContain('https://www.linkedin.com/in/vanderson-de-azevedo/');
});

it('deve conter o GitHub', () => {
expect(contactLinks).toContain('https://github.com/vazvdr');
});

it('deve conter um link do Instagram', () => {
expect(contactLinks.some((link) => link.startsWith('https://www.instagram.com/'))).toBe(true);
});

it('deve conter um link do WhatsApp', () => {
expect(contactLinks.some((link) => link.startsWith('https://wa.me/'))).toBe(true);
});

it('todos os links devem utilizar HTTPS', () => {
expect(contactLinks.every((link) => link.startsWith('https://'))).toBe(true);
});
});
