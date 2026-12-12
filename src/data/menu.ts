// The real menu (from the printed menu, "Cardapio_Parrilla_do_Don_WhatsApp_ajustado", Dec 2026).
// Prices in reais.

export interface MenuItem {
  name: string;
  detail?: string;
  price?: number;
  /** Several prices with a label each (e.g. weekdays / weekends). */
  prices?: { label: string; price: number }[];
}

export interface MenuCategory {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
  footnote?: string;
}

export interface MenuGroup {
  id: 'comidas' | 'bebidas';
  categories: MenuCategory[];
}

const tue_fri_lunch: string = 'Terça a sexta (almoço)';
const weekend: string = 'Sábado, domingo e feriados (almoço e jantar)';
const toscanoOuChorizo: string = 'Toscano ou chorizo';
const linguicaSides: string = 'Cebola assada, vinagrete e pão';
const chefSauce = 'molho do chef';

export const menu: MenuGroup[] = [
  {
    id: 'comidas',
    categories: [
      {
        id: 'entradas',
        title: 'Entradas',
        items: [
          { name: 'Morcilla Espanhola Pirineus', price: 49 },
          {
            name: 'Empanadas Argentinas',
            detail: 'Carne, queijo, cebola caramelizada, frango com catupiry, berinjela, carne seca com abóbora',
            price: 14,
          },
          { name: 'Linguiça Parrilla', detail: 'Com ou sem pimenta', price: 39 },
          { name: 'Croquete (3 unid.)', detail: toscanoOuChorizo, price: 29 },
          { name: 'Bolinho de Arroz Biro Biro', price: 24 },
          { name: 'Salada da Casa', price: 19 },
          { name: 'Mini Pastel de Nata de Bacalhau (3 unid.)', price: 29 },
        ],
      },
      {
        id: 'executivos',
        title: 'Executivos',
        note: 'Prato completo: acompanha arroz biro-biro, farofa especial, fritas, salada da casa e sobremesa do dia.',
        items: [
          {
            name: 'Escolha o prato',
            detail: 'Entrecot, bife chorizo, mignon à parmegiana, bombom de filé mignon (250g), costela com molho barbecue, copa lombo à milanesa ou salmão grelhado. Opcional: purê e legumes.',
            prices: [
              { label: tue_fri_lunch, price: 79 },
              { label: weekend, price: 89 },
            ],
          },
          {
            name: 'Galeto Desossado',
            prices: [
              { label: tue_fri_lunch, price: 59 },
              { label: weekend, price: 69 },
            ],
          },
        ],
        footnote: 'Prato dividido (executivos e cortes premium): taxa de R$ 47.',
      },
      {
        id: 'infantil',
        title: 'Menu infantil',
        note: 'Acompanha arroz, fritas e uma sobremesa do dia.',
        items: [{ name: 'Hambúrguer, mignon ou galeto', price: 59 }],
      },
      {
        id: 'cortes-premium',
        title: 'Cortes premium argentinos',
        note: 'Experiência completa: arroz, farofa, salada da casa e sobremesa do dia.',
        items: [
          { name: 'Prime Rib', price: 145 },
          { name: 'Carré de Cordeiro', price: 145 },
          { name: 'Assado de Tira', price: 145 },
          { name: 'Bife Ancho', price: 109 },
          { name: 'Bife Chorizo', price: 99 },
          { name: 'Bombom de Filé Mignon', price: 99 },
        ],
      },
      {
        id: 'cortes-individuais',
        title: 'Cortes individuais',
        note: 'Acompanhamentos à parte: veja as guarnições.',
        items: [
          { name: 'Entrecot 250g', price: 46 },
          { name: 'Bife Chorizo 250g', price: 49 },
          { name: 'Galeto Desossado 250g', price: 39 },
          { name: 'Salmão Grelhado 250g', price: 49 },
          { name: 'Bombom de Filé Mignon 250g', price: 49 },
          { name: 'Costela com Molho Barbecue 250g', price: 49 },
        ],
      },
      {
        id: 'guarnicoes',
        title: 'Guarnições',
        items: [
          { name: 'Legumes Grelhados', price: 23 },
          { name: 'Purê de Batata', price: 23 },
          { name: 'Arroz Branco', price: 14 },
          { name: 'Arroz Biro-Biro', price: 22 },
          { name: 'Arroz com Brócolis', price: 24 },
          { name: 'Batata Frita', price: 14 },
          { name: 'Cebola Assada', price: 14 },
          { name: 'Farofa', price: 26 },
          { name: 'Salsa Criolla', price: 12 },
        ],
      },
      {
        id: 'petiscos',
        title: 'Petiscos',
        items: [
          { name: 'Batata Frita', price: 34 },
          { name: 'Linguiça Artesanal', detail: linguicaSides, price: 58 },
          { name: 'Frango à Passarinho', price: 58 },
          { name: 'Tulipa de Frango', price: 39 },
          {
            name: 'Chapa Quente',
            detail: '500g de bife de chorizo + 400g de batatas e molho chimichurri',
            price: 125,
          },
          { name: 'Toscana na Chapa', detail: linguicaSides, price: 49 },
          { name: 'Panceta', price: 32 },
          { name: 'Croquete (6 unid.)', detail: toscanoOuChorizo, price: 49 },
          { name: 'Bolinho de Arroz Biro Biro (6 unid.)', price: 39 },
          {
            name: 'Pastel (6 unid.)',
            detail: 'Carne ou queijo',
            price: 39,
          },
          { name: 'Mini Pastel de Nata de Bacalhau (6 unid.)', price: 49 },
        ],
      },
      {
        id: 'espetos',
        title: 'Espetos',
        items: [
          { name: 'Panceta', price: 19 },
          { name: 'Queijo', price: 19 },
          { name: 'Frango', price: 19 },
          { name: 'Kafta', price: 19 },
          { name: 'Mignon', price: 23 },
          { name: 'Coração', price: 23 },
          { name: 'Chorizo', price: 23 },
        ],
      },
      {
        id: 'hamburguer',
        title: 'Hambúrguer 200g',
        items: [
          {
            name: 'X-Burguer',
            detail: `Queijo prato e ${chefSauce}`,
            price: 39,
          },
          {
            name: 'X-Salada',
            detail: `Salada, queijo prato e ${chefSauce}`,
            price: 44,
          },
          {
            name: 'Black Angus',
            detail: `Bacon, queijo prato e ${chefSauce}`,
            price: 54,
          },
          { name: 'Smash', detail: 'Cheddar e bacon', price: 32 },
          { name: 'Smash Double', detail: 'Cheddar e bacon', price: 39 },
        ],
      },
      {
        id: 'choripan',
        title: 'Choripán',
        items: [
          {
            name: 'Choripán',
            detail: 'Pão, linguiça e chimichurri',
            price: 32,
          },
        ],
      },
      {
        id: 'sobremesas',
        title: 'Sobremesas',
        items: [
          { name: 'Pudim de Leite', price: 19 },
          { name: 'Pedaço de Abacaxi', price: 12 },
          { name: 'Petit Gâteau', price: 29 },
          { name: 'Pastel de Nata', price: 24 },
          {
            name: 'Churros',
            detail: '4 unidades com uma porção de doce de leite',
            price: 26,
          },
        ],
      },
    ],
  },
  {
    id: 'bebidas',
    categories: [
      {
        id: 'drinks',
        title: 'Drinks',
        items: [
          { name: 'Negroni', price: 42 },
          { name: 'Whisky Sour', price: 42 },
          { name: 'Boulevardier', price: 42 },
          { name: 'Aperol Spritz', price: 34 },
          { name: 'Campari Spritz', price: 34 },
          {
            name: 'Gin',
            detail: 'Maracujá, morango, abacaxi ou limão-siciliano',
            price: 34,
          },
          { name: 'Coquetel sem álcool', price: 19 },
        ],
      },
      {
        id: 'vinhos',
        title: 'Vinhos (taça)',
        items: [
          { name: 'Niepoort Porto Ruby (cálice)', price: 40 },
          { name: 'Tinto Reserva Cabernet Sauvignon', price: 30 },
          { name: 'Branco Reserva Chardonnay', price: 30 },
        ],
      },
      {
        id: 'caipirinha',
        title: 'Caipirinha',
        items: [
          { name: 'Cachaça', price: 29 },
          { name: 'Absolut', price: 44 },
          { name: 'Smirnoff', price: 36 },
          { name: 'Saquê', price: 29 },
          {
            name: 'Especial',
            detail: 'Smirnoff, dois limões e rapadura',
            price: 44,
          },
        ],
      },
      {
        id: 'cervejas',
        title: 'Cervejas',
        items: [
          { name: 'Stella Long Neck', price: 15 },
          { name: 'Corona Long Neck', price: 15 },
          { name: 'Heineken Long Neck', price: 15 },
          { name: 'Chopp (caneca)', price: 16 },
        ],
      },
      {
        id: 'doses',
        title: 'Doses',
        items: [
          { name: 'Jameson', price: 24 },
          { name: 'Chivas', price: 32 },
          { name: 'Absolut', price: 24 },
          { name: 'Cîroc', price: 28 },
          { name: 'Smirnoff', price: 18 },
          { name: 'Licor 43', price: 24 },
          { name: 'Fundador', price: 24 },
        ],
      },
      {
        id: 'cachacas',
        title: 'Cachaças e tequilas',
        items: [
          { name: 'Espírito de Minas', price: 23 },
          { name: 'Salinas', price: 14 },
          { name: 'Seleta', price: 14 },
          { name: 'Tequila Prata', price: 23 },
          { name: 'Tequila Ouro', price: 23 },
        ],
      },
      {
        id: 'sucos',
        title: 'Sucos',
        items: [
          {
            name: 'Laranja, abacaxi, maracujá, morango ou limão',
            price: 16,
          },
          { name: 'Com duas frutas', price: 19 },
          {
            name: 'Especiais com água de coco',
            detail: 'Uva verde, abacaxi, maracujá ou morango',
            price: 22,
          },
        ],
      },
      {
        id: 'bebidas',
        title: 'Bebidas',
        items: [
          { name: 'Água Prata', price: 7 },
          { name: 'Água Prata com gás', price: 8 },
          { name: 'Schweppes Citrus', price: 10 },
          { name: 'H2OH!', price: 10 },
          { name: 'Coca-Cola', price: 9 },
          { name: 'Coca-Cola Zero', price: 9 },
          { name: 'Guaraná', price: 9 },
          { name: 'Guaraná Zero', price: 9 },
          { name: 'Tônica', price: 9 },
          { name: 'Fanta Laranja', price: 9 },
          { name: 'Soda / Soda Zero', price: 9 },
          { name: 'Chá gelado', price: 12 },
          { name: 'Red Bull', price: 16 },
        ],
      },
    ],
  },
];

// Desktop filters (phones show the whole menu as one list): Comidas / Bebidas, then a few
// sub-filters, each showing one or more categories (by id, in this order).
export interface MenuFilter {
  id: string;
  title: string;
  categories: string[];
}

export const menuFilters: Record<MenuGroup['id'], MenuFilter[]> = {
  comidas: [
    { id: 'f-entradas', title: 'Entradas', categories: ['entradas'] },
    {
      id: 'f-pratos',
      title: 'Pratos',
      categories: ['cortes-premium', 'cortes-individuais', 'guarnicoes'],
    },
    { id: 'f-executivos', title: 'Executivos', categories: ['executivos'] },
    { id: 'f-infantil', title: 'Infantil', categories: ['infantil'] },
    {
      id: 'f-petiscos',
      title: 'Petiscos e lanches',
      categories: ['petiscos', 'espetos', 'hamburguer', 'choripan'],
    },
    { id: 'f-sobremesas', title: 'Sobremesas', categories: ['sobremesas'] },
  ],
  bebidas: [
    {
      id: 'f-drinks',
      title: 'Drinks e caipirinhas',
      categories: ['drinks', 'caipirinha'],
    },
    { id: 'f-cervejas', title: 'Cervejas', categories: ['cervejas'] },
    {
      id: 'f-vinhos',
      title: 'Vinhos e destilados',
      categories: ['vinhos', 'doses', 'cachacas'],
    },
    {
      id: 'f-sem-alcool',
      title: 'Sem álcool',
      categories: ['sucos', 'bebidas'],
    },
  ],
};

/** Which desktop filter shows a category. */
export const filterOf = (categoryId: string) =>
  Object.values(menuFilters)
    .flat()
    .find((f) => f.categories.includes(categoryId));
