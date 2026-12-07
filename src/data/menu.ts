import type { Lang } from '../i18n/ui';

// The real menu (from the printed menu, "Cardapio_Parrilla_do_Don_WhatsApp_ajustado", Dec 2026).
// Prices in reais. Dish names stay in Portuguese in every language (that's how they're called in the
// restaurant); category titles, notes and descriptions are translated.
// A text is either one string (same in every language) or one per language.

export type Text = string | Record<Lang, string>;

export interface MenuItem {
  name: Text;
  detail?: Text;
  price?: number;
  /** Several prices with a label each (e.g. weekdays / weekends). */
  prices?: { label: Text; price: number }[];
}

export interface MenuCategory {
  id: string;
  title: Record<Lang, string>;
  note?: Text;
  items: MenuItem[];
  footnote?: Text;
}

export interface MenuGroup {
  id: 'comidas' | 'bebidas';
  categories: MenuCategory[];
}

export const textIn = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang]);

const tue_fri_lunch: Text = { pt: 'Terça a sexta (almoço)', en: 'Tue–Fri (lunch)', es: 'Martes a viernes (almuerzo)' };
const weekend: Text = {
  pt: 'Sábado, domingo e feriados (almoço e jantar)',
  en: 'Sat, Sun & holidays (lunch and dinner)',
  es: 'Sábados, domingos y feriados (almuerzo y cena)',
};
const toscanoOuChorizo: Text = { pt: 'Toscano ou chorizo', en: 'Tuscan sausage or chorizo', es: 'Toscano o chorizo' };
const linguicaSides: Text = {
  pt: 'Cebola assada, vinagrete e pão',
  en: 'Roasted onion, vinaigrette and bread',
  es: 'Cebolla asada, vinagreta y pan',
};
const chefSauce = { pt: 'molho do chef', en: "chef's sauce", es: 'salsa del chef' };

export const menu: MenuGroup[] = [
  {
    id: 'comidas',
    categories: [
      {
        id: 'entradas',
        title: { pt: 'Entradas', en: 'Starters', es: 'Entradas' },
        items: [
          { name: 'Morcilla Espanhola Pirineus', price: 49 },
          {
            name: 'Empanadas Argentinas',
            detail: {
              pt: 'Carne, queijo, cebola caramelizada, frango com catupiry, berinjela, carne seca com abóbora',
              en: 'Beef, cheese, caramelised onion, chicken with catupiry cheese, aubergine, dried beef with pumpkin',
              es: 'Carne, queso, cebolla caramelizada, pollo con catupiry, berenjena, carne seca con calabaza',
            },
            price: 14,
          },
          { name: 'Linguiça Parrilla', detail: { pt: 'Com ou sem pimenta', en: 'Mild or spicy', es: 'Con o sin picante' }, price: 39 },
          { name: { pt: 'Croquete (3 unid.)', en: 'Croquete (3 pcs)', es: 'Croquete (3 u.)' }, detail: toscanoOuChorizo, price: 29 },
          { name: 'Bolinho de Arroz Biro Biro', price: 24 },
          { name: 'Salada da Casa', price: 19 },
          { name: { pt: 'Mini Pastel de Nata de Bacalhau (3 unid.)', en: 'Mini Pastel de Nata de Bacalhau (3 pcs)', es: 'Mini Pastel de Nata de Bacalhau (3 u.)' }, price: 29 },
        ],
      },
      {
        id: 'executivos',
        title: { pt: 'Executivos', en: 'Set lunch', es: 'Ejecutivos' },
        note: {
          pt: 'Prato completo: acompanha arroz biro-biro, farofa especial, fritas, salada da casa e sobremesa do dia.',
          en: "Full plate: comes with biro-biro rice, special farofa, fries, house salad and the dessert of the day.",
          es: 'Plato completo: viene con arroz biro-biro, farofa especial, papas fritas, ensalada de la casa y postre del día.',
        },
        items: [
          {
            name: {
              pt: 'Escolha o prato',
              en: 'Choose your main',
              es: 'Elegí el plato',
            },
            detail: {
              pt: 'Entrecot, bife chorizo, mignon à parmegiana, bombom de filé mignon (250g), costela com molho barbecue, copa lombo à milanesa ou salmão grelhado. Opcional: purê e legumes.',
              en: 'Entrecot, bife chorizo, mignon parmigiana, filet mignon medallion (250g), ribs with barbecue sauce, breaded pork loin or grilled salmon. Optional: mashed potatoes and vegetables.',
              es: 'Entrecot, bife de chorizo, mignon a la parmesana, medallón de lomo (250g), costilla con salsa barbacoa, bondiola a la milanesa o salmón grillado. Opcional: puré y verduras.',
            },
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
        footnote: {
          pt: 'Prato dividido (executivos e cortes premium): taxa de R$ 47.',
          en: 'Shared plate (set lunch and premium cuts): R$ 47 fee.',
          es: 'Plato compartido (ejecutivos y cortes premium): cargo de R$ 47.',
        },
      },
      {
        id: 'infantil',
        title: { pt: 'Menu infantil', en: "Kids' menu", es: 'Menú infantil' },
        note: {
          pt: 'Acompanha arroz, fritas e uma sobremesa do dia.',
          en: 'Comes with rice, fries and a dessert of the day.',
          es: 'Viene con arroz, papas fritas y un postre del día.',
        },
        items: [{ name: { pt: 'Hambúrguer, mignon ou galeto', en: 'Burger, mignon or chicken', es: 'Hamburguesa, mignon o pollo' }, price: 59 }],
      },
      {
        id: 'cortes-premium',
        title: { pt: 'Cortes premium argentinos', en: 'Argentine premium cuts', es: 'Cortes premium argentinos' },
        note: {
          pt: 'Experiência completa: arroz, farofa, salada da casa e sobremesa do dia.',
          en: 'The full experience: rice, farofa, house salad and the dessert of the day.',
          es: 'Experiencia completa: arroz, farofa, ensalada de la casa y postre del día.',
        },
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
        title: { pt: 'Cortes individuais', en: 'Single cuts', es: 'Cortes individuales' },
        note: {
          pt: 'Acompanhamentos à parte: veja as guarnições.',
          en: 'Sides not included: see the side dishes.',
          es: 'Guarniciones aparte: mirá las opciones.',
        },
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
        title: { pt: 'Guarnições', en: 'Side dishes', es: 'Guarniciones' },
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
        title: { pt: 'Petiscos', en: 'Bar snacks', es: 'Picadas' },
        items: [
          { name: 'Batata Frita', price: 34 },
          { name: 'Linguiça Artesanal', detail: linguicaSides, price: 58 },
          { name: 'Frango à Passarinho', price: 58 },
          { name: 'Tulipa de Frango', price: 39 },
          {
            name: 'Chapa Quente',
            detail: {
              pt: '500g de bife de chorizo + 400g de batatas e molho chimichurri',
              en: '500g bife de chorizo + 400g potatoes and chimichurri sauce',
              es: '500g de bife de chorizo + 400g de papas y chimichurri',
            },
            price: 125,
          },
          { name: 'Toscana na Chapa', detail: linguicaSides, price: 49 },
          { name: 'Panceta', price: 32 },
          { name: { pt: 'Croquete (6 unid.)', en: 'Croquete (6 pcs)', es: 'Croquete (6 u.)' }, detail: toscanoOuChorizo, price: 49 },
          { name: { pt: 'Bolinho de Arroz Biro Biro (6 unid.)', en: 'Bolinho de Arroz Biro Biro (6 pcs)', es: 'Bolinho de Arroz Biro Biro (6 u.)' }, price: 39 },
          {
            name: { pt: 'Pastel (6 unid.)', en: 'Pastel (6 pcs)', es: 'Pastel (6 u.)' },
            detail: { pt: 'Carne ou queijo', en: 'Beef or cheese', es: 'Carne o queso' },
            price: 39,
          },
          { name: { pt: 'Mini Pastel de Nata de Bacalhau (6 unid.)', en: 'Mini Pastel de Nata de Bacalhau (6 pcs)', es: 'Mini Pastel de Nata de Bacalhau (6 u.)' }, price: 49 },
        ],
      },
      {
        id: 'espetos',
        title: { pt: 'Espetos', en: 'Skewers', es: 'Brochetas' },
        items: [
          { name: 'Panceta', price: 19 },
          { name: { pt: 'Queijo', en: 'Cheese', es: 'Queso' }, price: 19 },
          { name: { pt: 'Frango', en: 'Chicken', es: 'Pollo' }, price: 19 },
          { name: 'Kafta', price: 19 },
          { name: 'Mignon', price: 23 },
          { name: { pt: 'Coração', en: 'Chicken hearts', es: 'Corazón' }, price: 23 },
          { name: 'Chorizo', price: 23 },
        ],
      },
      {
        id: 'hamburguer',
        title: { pt: 'Hambúrguer 200g', en: 'Burgers 200g', es: 'Hamburguesas 200g' },
        items: [
          {
            name: 'X-Burguer',
            detail: { pt: `Queijo prato e ${chefSauce.pt}`, en: `Cheese and ${chefSauce.en}`, es: `Queso y ${chefSauce.es}` },
            price: 39,
          },
          {
            name: 'X-Salada',
            detail: { pt: `Salada, queijo prato e ${chefSauce.pt}`, en: `Salad, cheese and ${chefSauce.en}`, es: `Ensalada, queso y ${chefSauce.es}` },
            price: 44,
          },
          {
            name: 'Black Angus',
            detail: { pt: `Bacon, queijo prato e ${chefSauce.pt}`, en: `Bacon, cheese and ${chefSauce.en}`, es: `Panceta, queso y ${chefSauce.es}` },
            price: 54,
          },
          { name: 'Smash', detail: { pt: 'Cheddar e bacon', en: 'Cheddar and bacon', es: 'Cheddar y panceta' }, price: 32 },
          { name: 'Smash Double', detail: { pt: 'Cheddar e bacon', en: 'Cheddar and bacon', es: 'Cheddar y panceta' }, price: 39 },
        ],
      },
      {
        id: 'choripan',
        title: { pt: 'Choripán', en: 'Choripán', es: 'Choripán' },
        items: [
          {
            name: 'Choripán',
            detail: { pt: 'Pão, linguiça e chimichurri', en: 'Bread, sausage and chimichurri', es: 'Pan, chorizo y chimichurri' },
            price: 32,
          },
        ],
      },
      {
        id: 'sobremesas',
        title: { pt: 'Sobremesas', en: 'Desserts', es: 'Postres' },
        items: [
          { name: 'Pudim de Leite', price: 19 },
          { name: { pt: 'Pedaço de Abacaxi', en: 'Pineapple slice', es: 'Porción de ananá' }, price: 12 },
          { name: 'Petit Gâteau', price: 29 },
          { name: 'Pastel de Nata', price: 24 },
          {
            name: 'Churros',
            detail: {
              pt: '4 unidades com uma porção de doce de leite',
              en: '4 pieces with a side of dulce de leche',
              es: '4 unidades con una porción de dulce de leche',
            },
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
        title: { pt: 'Drinks', en: 'Cocktails', es: 'Tragos' },
        items: [
          { name: 'Negroni', price: 42 },
          { name: 'Whisky Sour', price: 42 },
          { name: 'Boulevardier', price: 42 },
          { name: 'Aperol Spritz', price: 34 },
          { name: 'Campari Spritz', price: 34 },
          {
            name: 'Gin',
            detail: { pt: 'Maracujá, morango, abacaxi ou limão-siciliano', en: 'Passion fruit, strawberry, pineapple or lemon', es: 'Maracuyá, frutilla, ananá o limón' },
            price: 34,
          },
          { name: { pt: 'Coquetel sem álcool', en: 'Alcohol-free cocktail', es: 'Trago sin alcohol' }, price: 19 },
        ],
      },
      {
        id: 'vinhos',
        title: { pt: 'Vinhos (taça)', en: 'Wine (by the glass)', es: 'Vinos (copa)' },
        items: [
          { name: { pt: 'Niepoort Porto Ruby (cálice)', en: 'Niepoort Ruby Port (glass)', es: 'Niepoort Oporto Ruby (copita)' }, price: 40 },
          { name: { pt: 'Tinto Reserva Cabernet Sauvignon', en: 'Red Reserva Cabernet Sauvignon', es: 'Tinto Reserva Cabernet Sauvignon' }, price: 30 },
          { name: { pt: 'Branco Reserva Chardonnay', en: 'White Reserva Chardonnay', es: 'Blanco Reserva Chardonnay' }, price: 30 },
        ],
      },
      {
        id: 'caipirinha',
        title: { pt: 'Caipirinha', en: 'Caipirinha', es: 'Caipiriña' },
        items: [
          { name: 'Cachaça', price: 29 },
          { name: 'Absolut', price: 44 },
          { name: 'Smirnoff', price: 36 },
          { name: { pt: 'Saquê', en: 'Sake', es: 'Sake' }, price: 29 },
          {
            name: 'Especial',
            detail: { pt: 'Smirnoff, dois limões e rapadura', en: 'Smirnoff, two limes and raw cane sugar', es: 'Smirnoff, dos limones y rapadura' },
            price: 44,
          },
        ],
      },
      {
        id: 'cervejas',
        title: { pt: 'Cervejas', en: 'Beer', es: 'Cervezas' },
        items: [
          { name: 'Stella Long Neck', price: 15 },
          { name: 'Corona Long Neck', price: 15 },
          { name: 'Heineken Long Neck', price: 15 },
          { name: { pt: 'Chopp (caneca)', en: 'Draft beer (mug)', es: 'Chopp (jarra)' }, price: 16 },
        ],
      },
      {
        id: 'doses',
        title: { pt: 'Doses', en: 'Spirits', es: 'Medidas' },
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
        title: { pt: 'Cachaças e tequilas', en: 'Cachaça and tequila', es: 'Cachazas y tequilas' },
        items: [
          { name: 'Espírito de Minas', price: 23 },
          { name: 'Salinas', price: 14 },
          { name: 'Seleta', price: 14 },
          { name: { pt: 'Tequila Prata', en: 'Tequila Silver', es: 'Tequila Plata' }, price: 23 },
          { name: { pt: 'Tequila Ouro', en: 'Tequila Gold', es: 'Tequila Oro' }, price: 23 },
        ],
      },
      {
        id: 'sucos',
        title: { pt: 'Sucos', en: 'Juices', es: 'Jugos' },
        items: [
          {
            name: { pt: 'Laranja, abacaxi, maracujá, morango ou limão', en: 'Orange, pineapple, passion fruit, strawberry or lime', es: 'Naranja, ananá, maracuyá, frutilla o limón' },
            price: 16,
          },
          { name: { pt: 'Com duas frutas', en: 'Two fruits', es: 'Con dos frutas' }, price: 19 },
          {
            name: { pt: 'Especiais com água de coco', en: 'Specials with coconut water', es: 'Especiales con agua de coco' },
            detail: { pt: 'Uva verde, abacaxi, maracujá ou morango', en: 'Green grape, pineapple, passion fruit or strawberry', es: 'Uva verde, ananá, maracuyá o frutilla' },
            price: 22,
          },
        ],
      },
      {
        id: 'bebidas',
        title: { pt: 'Bebidas', en: 'Soft drinks', es: 'Bebidas' },
        items: [
          { name: { pt: 'Água Prata', en: 'Still water (Prata)', es: 'Agua Prata sin gas' }, price: 7 },
          { name: { pt: 'Água Prata com gás', en: 'Sparkling water (Prata)', es: 'Agua Prata con gas' }, price: 8 },
          { name: 'Schweppes Citrus', price: 10 },
          { name: 'H2OH!', price: 10 },
          { name: 'Coca-Cola', price: 9 },
          { name: 'Coca-Cola Zero', price: 9 },
          { name: 'Guaraná', price: 9 },
          { name: 'Guaraná Zero', price: 9 },
          { name: { pt: 'Tônica', en: 'Tonic water', es: 'Agua tónica' }, price: 9 },
          { name: 'Fanta Laranja', price: 9 },
          { name: 'Soda / Soda Zero', price: 9 },
          { name: { pt: 'Chá gelado', en: 'Iced tea', es: 'Té helado' }, price: 12 },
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
  title: Record<Lang, string>;
  categories: string[];
}

export const menuFilters: Record<MenuGroup['id'], MenuFilter[]> = {
  comidas: [
    { id: 'f-entradas', title: { pt: 'Entradas', en: 'Starters', es: 'Entradas' }, categories: ['entradas'] },
    {
      id: 'f-pratos',
      title: { pt: 'Pratos', en: 'Mains', es: 'Platos' },
      categories: ['cortes-premium', 'cortes-individuais', 'guarnicoes'],
    },
    { id: 'f-executivos', title: { pt: 'Executivos', en: 'Set lunch', es: 'Ejecutivos' }, categories: ['executivos'] },
    { id: 'f-infantil', title: { pt: 'Infantil', en: 'Kids', es: 'Infantil' }, categories: ['infantil'] },
    {
      id: 'f-petiscos',
      title: { pt: 'Petiscos e lanches', en: 'Snacks and sandwiches', es: 'Picadas y sándwiches' },
      categories: ['petiscos', 'espetos', 'hamburguer', 'choripan'],
    },
    { id: 'f-sobremesas', title: { pt: 'Sobremesas', en: 'Desserts', es: 'Postres' }, categories: ['sobremesas'] },
  ],
  bebidas: [
    {
      id: 'f-drinks',
      title: { pt: 'Drinks e caipirinhas', en: 'Cocktails and caipirinhas', es: 'Tragos y caipiriñas' },
      categories: ['drinks', 'caipirinha'],
    },
    { id: 'f-cervejas', title: { pt: 'Cervejas', en: 'Beer', es: 'Cervezas' }, categories: ['cervejas'] },
    {
      id: 'f-vinhos',
      title: { pt: 'Vinhos e destilados', en: 'Wine and spirits', es: 'Vinos y destilados' },
      categories: ['vinhos', 'doses', 'cachacas'],
    },
    {
      id: 'f-sem-alcool',
      title: { pt: 'Sem álcool', en: 'Non-alcoholic', es: 'Sin alcohol' },
      categories: ['sucos', 'bebidas'],
    },
  ],
};

/** Which desktop filter shows a category. */
export const filterOf = (categoryId: string) =>
  Object.values(menuFilters)
    .flat()
    .find((f) => f.categories.includes(categoryId));
