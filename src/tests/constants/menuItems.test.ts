import { getMenuItems } from '@/constants/menuItems';

const dictionary = {
menu: {
about: 'Sobre',
education: 'Educação',
work: 'Trabalhos',
skills: 'Habilidades',
projects: 'Projetos',
contact: 'Contatos',
},
} as Parameters<typeof getMenuItems>[0];

describe('getMenuItems', () => {
const menuItems = getMenuItems(dictionary);

it('deve retornar seis itens de menu', () => {
expect(menuItems).toHaveLength(6);
});

it('todos os itens devem possuir label, id, href e preview', () => {
menuItems.forEach((item) => {
expect(item).toEqual(
expect.objectContaining({
label: expect.any(String),
id: expect.any(String),
href: expect.any(String),
preview: expect.any(String),
}),
);
});
});

it('deve retornar os IDs esperados', () => {
expect(menuItems.map((item) => item.id)).toEqual([
'sobre',
'educacao',
'trabalhos',
'habilidades',
'projetos',
'contatos',
]);
});

it('deve retornar as rotas esperadas', () => {
expect(menuItems.map((item) => item.href)).toEqual([
'/about',
'/education',
'/works',
'/skills',
'/projects',
'/contacts',
]);
});

it('deve utilizar os textos fornecidos pelo dicionário', () => {
expect(menuItems.map((item) => item.label)).toEqual([
'Sobre',
'Educação',
'Trabalhos',
'Habilidades',
'Projetos',
'Contatos',
]);
});

it('todos os previews devem apontar para arquivos WebP', () => {
expect(menuItems.every((item) => item.preview.endsWith('.webp'))).toBe(true);
});

it('todos os previews devem estar dentro de /previews', () => {
expect(menuItems.every((item) => item.preview.startsWith('/previews/'))).toBe(true);
});

it('deve preservar a ordem dos itens do menu', () => {
expect(menuItems.map((item) => item.id)).toEqual([
'sobre',
'educacao',
'trabalhos',
'habilidades',
'projetos',
'contatos',
]);
});
});
