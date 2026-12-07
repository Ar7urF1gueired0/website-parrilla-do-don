import type { Lang } from '../i18n/ui';

// Longer page texts (Eventos, Nossa história), one version per language.
// DRAFTS written by Claude (2026-12-06) for the user to edit. Only facts used: opened in 2025,
// two units (Vila Leopoldina, Parque Continental), what's on the menu. Fun facts are about grilling in general (no Argentina references: user, 2026-12-07).

type L<T> = Record<Lang, T>;

// Placeholder until the owner writes the real story (user, 2026-12-07).
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_2 =
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

// Homepage section texts — written by the user (2026-12-07); en/es are translations.
export const homeTeasers: L<{ unidades: string; cardapio: string; eventos: string; historia: string }> = {
  pt: {
    unidades: 'Venha conhecer nossas casas. Faça sua reserva na unidade mais perto de você!',
    cardapio: 'Veja o nosso cardápio completo. Temos uma variedade de entradas, cortes e bebidas para você escolher.',
    eventos: 'Venha fazer o seu happy hour, festa de aniversário, almoço com clientes ou confraternização com a gente! Mande uma mensagem para o nosso WhatsApp para marcarmos uma data na sua unidade preferida!',
    historia: LOREM,
  },
  en: {
    unidades: 'Come and visit us. Book a table at the location closest to you!',
    cardapio: 'See our full menu. We have a variety of starters, cuts and drinks for you to choose from.',
    eventos: 'Celebrate your happy hour, birthday party, client lunch or team get-together with us! Send us a message on WhatsApp and we will set a date at your favourite location!',
    historia: LOREM,
  },
  es: {
    unidades: 'Vení a conocer nuestras casas. ¡Reservá en la sede que te quede más cerca!',
    cardapio: 'Mirá nuestro menú completo. Tenemos una variedad de entradas, cortes y bebidas para que elijas.',
    eventos: '¡Vení a hacer tu after office, tu cumpleaños, un almuerzo con clientes o el encuentro de fin de año con nosotros! Escribinos por WhatsApp y armamos una fecha en tu sede preferida.',
    historia: LOREM,
  },
};

// Homepage Eventos section: four quick facts with icons, under the text (no capacity/price: those differ per unit).
export const homeEventFacts: L<{ icon: 'mapPin' | 'users' | 'beer' | 'cake'; text: string }[]> = {
  pt: [
    { icon: 'mapPin', text: 'Leopoldina e Continental' },
    { icon: 'beer', text: 'Happy hour' },
    { icon: 'cake', text: 'Aniversários' },
    { icon: 'users', text: 'Confraternizações' },
  ],
  en: [
    { icon: 'mapPin', text: 'Leopoldina and Continental' },
    { icon: 'beer', text: 'Happy hours' },
    { icon: 'cake', text: 'Birthdays' },
    { icon: 'users', text: 'Team get-togethers' },
  ],
  es: [
    { icon: 'mapPin', text: 'Leopoldina y Continental' },
    { icon: 'beer', text: 'After office' },
    { icon: 'cake', text: 'Cumpleaños' },
    { icon: 'users', text: 'Encuentros de equipo' },
  ],
};

// Eventos page. Event space info comes from the owners' sheet
// "Espaço de Eventos – Parrilla do Don Vila Leopoldina" (2026-12-07). Only the Leopoldina unit has it.
// Both units host events (user, 2026-12-07); the details below are Leopoldina's sheet. Event buttons open the unit chooser.

interface EventPackage {
  name: string;
  tag: string;
  price: string;
  text: string;
  minSpend: string;
  duration: string;
  featured?: boolean;
}

export const events: L<{
  lead: string;
  spaceTitle: string;
  unitLabel: string;
  otherUnit: string; // the other unit also hosts events; its details aren't on the sheet yet
  area: string;
  areaText: string;
  capacityTitle: string;
  capacities: { label: string; value: string }[];
  packagesTitle: string;
  packagesNote: string;
  perPerson: string;
  packages: EventPackage[];
  extras: string[];
  drinksTitle: string;
  drinks: { tag: string; price: string; text: string }[];
  conditionsTitle: string;
  conditions: string[];
  howTitle: string;
  how: string;
  cta: string;
  note: string;
  message: string; // pre-typed WhatsApp message; {unit} = unit name
}> = {
  pt: {
    lead: 'Toda comemoração fica melhor em volta de uma boa mesa. Recebemos grupos para almoços de negócios, aniversários, happy hours e confraternizações, com cortes na brasa, petiscos para dividir e bar completo.',
    spaceTitle: 'Espaço de eventos',
    unitLabel: 'Unidade Vila Leopoldina',
    otherUnit: 'A unidade Parque Continental também recebe eventos. Fale com a gente pelo WhatsApp para saber capacidade e valores.',
    area: '34 m²',
    areaText: 'Espaço de eventos com copa de apoio',
    capacityTitle: 'Capacidade',
    capacities: [
      { label: 'Mesa de reunião', value: 'até 17 pessoas' },
      { label: 'Jantar e apresentação', value: 'até 27 pessoas' },
    ],
    packagesTitle: 'Três opções, preço único por pessoa',
    packagesNote: 'Todas incluem bebidas não alcoólicas e café. Sem aluguel da sala: cada opção tem sua consumação mínima.',
    perPerson: 'por pessoa',
    packages: [
      {
        name: 'Executivo',
        tag: 'Almoço de negócios',
        price: 'R$ 155',
        text: 'Prato executivo à escolha, acompanhamentos da casa e sobremesa do dia.',
        minSpend: 'Consumação mínima: R$ 1.500',
        duration: 'Duração: até 3h',
      },
      {
        name: 'Prato especial',
        tag: 'Jantares e celebrações',
        price: 'R$ 240',
        text: '1 empanada por pessoa e linguiça parrilla para a mesa, corte argentino à escolha (inclui Prime Rib e Carré), salada, guarnições e sobremesa do dia.',
        minSpend: 'Consumação mínima: R$ 2.400',
        duration: 'Duração: até 4h',
        featured: true,
      },
      {
        name: 'Petiscos',
        tag: 'Happy hour e confraternização',
        price: 'R$ 190',
        text: 'Servidos à mesa: empanadas, croquetes, bolinho biro-biro, mini pastel de bacalhau, espetos, choripán, linguiça artesanal e batata frita.',
        minSpend: 'Consumação mínima: R$ 2.000',
        duration: 'Duração: até 3h',
      },
    ],
    extras: ['Reunião sem refeição: R$ 400 (até 4h, com água e café)', 'Hora extra: R$ 250', 'Menu infantil: R$ 79'],
    drinksTitle: 'Bebidas alcoólicas: pacotes para as 3 opções',
    drinks: [
      { tag: 'Cerveja', price: 'R$ 69', text: 'Chopp e long necks, por adulto' },
      { tag: 'Cerveja + caipirinha', price: 'R$ 99', text: 'Cerveja + caipirinhas de cachaça, saquê ou Smirnoff' },
      { tag: 'À parte', price: 'Por consumo', text: 'Vinhos, drinks especiais e doses · rolha R$ 50' },
    ],
    conditionsTitle: 'Condições',
    conditions: [
      'Consumação mínima conforme a opção',
      'Sinal de 30% para confirmar a data',
      'Número de convidados fechado 72h antes',
      '10% de serviço · nota fiscal PF ou PJ',
    ],
    howTitle: 'Reserve o espaço',
    how: 'Escolha a unidade e chame a gente no WhatsApp com a data, o número de convidados e a opção que você prefere. Nossa equipe confirma a disponibilidade.',
    cta: 'Consultar datas no WhatsApp',
    note: 'Valores sujeitos a alteração.',
    message: 'Olá! Gostaria de organizar um evento na unidade {unit}.',
  },
  en: {
    lead: 'Every celebration is better around a good table. We host groups for business lunches, birthdays, happy hours and team get-togethers, with cuts from the embers, snacks to share and a full bar.',
    spaceTitle: 'Events space',
    unitLabel: 'Vila Leopoldina location',
    otherUnit: 'Our Parque Continental location also hosts events. Message us on WhatsApp for capacity and prices.',
    area: '34 m²',
    areaText: 'Events room with a support pantry',
    capacityTitle: 'Capacity',
    capacities: [
      { label: 'Meeting table', value: 'up to 17 guests' },
      { label: 'Dinner and presentation', value: 'up to 27 guests' },
    ],
    packagesTitle: 'Three options, one price per person',
    packagesNote: 'All include soft drinks and coffee. No room hire fee: each option has its own minimum spend.',
    perPerson: 'per person',
    packages: [
      {
        name: 'Set lunch',
        tag: 'Business lunch',
        price: 'R$ 155',
        text: 'Set lunch main of your choice, house sides and the dessert of the day.',
        minSpend: 'Minimum spend: R$ 1,500',
        duration: 'Up to 3 hours',
      },
      {
        name: 'Special plate',
        tag: 'Dinners and celebrations',
        price: 'R$ 240',
        text: 'One empanada per guest and parrilla sausage for the table, an Argentine cut of your choice (Prime Rib and rack of lamb included), salad, sides and the dessert of the day.',
        minSpend: 'Minimum spend: R$ 2,400',
        duration: 'Up to 4 hours',
        featured: true,
      },
      {
        name: 'Bar snacks',
        tag: 'Happy hour and get-togethers',
        price: 'R$ 190',
        text: 'Served at the table: empanadas, croquetes, biro-biro rice balls, mini salt-cod pastries, skewers, choripán, artisan sausage and fries.',
        minSpend: 'Minimum spend: R$ 2,000',
        duration: 'Up to 3 hours',
      },
    ],
    extras: ['Meeting without a meal: R$ 400 (up to 4h, with water and coffee)', 'Extra hour: R$ 250', "Kids' menu: R$ 79"],
    drinksTitle: 'Alcoholic drinks: packages for all 3 options',
    drinks: [
      { tag: 'Beer', price: 'R$ 69', text: 'Draft and long-neck beer, per adult' },
      { tag: 'Beer + caipirinha', price: 'R$ 99', text: 'Beer + caipirinhas with cachaça, sake or Smirnoff' },
      { tag: 'Separately', price: 'As consumed', text: 'Wine, special cocktails and spirits · corkage R$ 50' },
    ],
    conditionsTitle: 'Terms',
    conditions: [
      'Minimum spend according to the option',
      '30% deposit to confirm the date',
      'Final guest count 72 hours before',
      '10% service charge · invoice for individuals or companies',
    ],
    howTitle: 'Book the space',
    how: 'Pick a location and message us on WhatsApp with the date, number of guests and the option you prefer. Our team will confirm availability.',
    cta: 'Check dates on WhatsApp',
    note: 'Prices subject to change.',
    message: 'Hi! I would like to organise an event at the {unit} location.',
  },
  es: {
    lead: 'Todo festejo es mejor alrededor de una buena mesa. Recibimos grupos para almuerzos de negocios, cumpleaños, after office y encuentros de empresa, con cortes a la brasa, picadas para compartir y barra completa.',
    spaceTitle: 'Espacio de eventos',
    unitLabel: 'Sede Vila Leopoldina',
    otherUnit: 'La sede Parque Continental también recibe eventos. Escribinos por WhatsApp para saber capacidad y precios.',
    area: '34 m²',
    areaText: 'Salón de eventos con office de apoyo',
    capacityTitle: 'Capacidad',
    capacities: [
      { label: 'Mesa de reunión', value: 'hasta 17 personas' },
      { label: 'Cena y presentación', value: 'hasta 27 personas' },
    ],
    packagesTitle: 'Tres opciones, precio único por persona',
    packagesNote: 'Todas incluyen bebidas sin alcohol y café. Sin alquiler del salón: cada opción tiene su consumo mínimo.',
    perPerson: 'por persona',
    packages: [
      {
        name: 'Ejecutivo',
        tag: 'Almuerzo de negocios',
        price: 'R$ 155',
        text: 'Plato ejecutivo a elección, guarniciones de la casa y postre del día.',
        minSpend: 'Consumo mínimo: R$ 1.500',
        duration: 'Duración: hasta 3 h',
      },
      {
        name: 'Plato especial',
        tag: 'Cenas y celebraciones',
        price: 'R$ 240',
        text: '1 empanada por persona y chorizo parrillero para la mesa, corte argentino a elección (incluye Prime Rib y carré de cordero), ensalada, guarniciones y postre del día.',
        minSpend: 'Consumo mínimo: R$ 2.400',
        duration: 'Duración: hasta 4 h',
        featured: true,
      },
      {
        name: 'Picadas',
        tag: 'After office y encuentros',
        price: 'R$ 190',
        text: 'Servidas en la mesa: empanadas, croquetas, bolitas de arroz biro-biro, mini pasteles de bacalao, brochetas, choripán, chorizo artesanal y papas fritas.',
        minSpend: 'Consumo mínimo: R$ 2.000',
        duration: 'Duración: hasta 3 h',
      },
    ],
    extras: ['Reunión sin comida: R$ 400 (hasta 4 h, con agua y café)', 'Hora extra: R$ 250', 'Menú infantil: R$ 79'],
    drinksTitle: 'Bebidas con alcohol: paquetes para las 3 opciones',
    drinks: [
      { tag: 'Cerveza', price: 'R$ 69', text: 'Chopp y porrones, por adulto' },
      { tag: 'Cerveza + caipiriña', price: 'R$ 99', text: 'Cerveza + caipiriñas de cachaza, sake o Smirnoff' },
      { tag: 'Aparte', price: 'Según consumo', text: 'Vinos, tragos especiales y medidas · descorche R$ 50' },
    ],
    conditionsTitle: 'Condiciones',
    conditions: [
      'Consumo mínimo según la opción',
      'Seña del 30% para confirmar la fecha',
      'Cantidad de invitados cerrada 72 h antes',
      '10% de servicio · factura para personas o empresas',
    ],
    howTitle: 'Reservá el espacio',
    how: 'Elegí la sede y escribinos por WhatsApp con la fecha, la cantidad de invitados y la opción que preferís. Nuestro equipo confirma la disponibilidad.',
    cta: 'Consultar fechas por WhatsApp',
    note: 'Valores sujetos a cambios.',
    message: '¡Hola! Quisiera organizar un evento en la sede {unit}.',
  },
};

export const history: L<{ story: string[]; facts: { title: string; text: string }[] }> = {
  pt: {
    story: [LOREM, LOREM_2],
    facts: [
      { title: 'Brasa, não chama', text: 'Na grelha, a carne não encosta no fogo: assa devagar sobre as brasas de lenha ou carvão. É isso que deixa a casquinha dourada e o miolo suculento.' },
      { title: 'Sal e mais nada', text: 'Para um bom corte, o tempero clássico é só sal grosso. Chimichurri e salsa criolla vão à mesa para cada um usar como quiser.' },
      { title: 'A capa de gordura', text: 'Assar o corte com a capa de gordura protege a carne e dá sabor. Se preferir, é só retirar no prato.' },
      { title: 'Hora do descanso', text: 'Depois da grelha, a carne descansa alguns minutos antes de ser fatiada. Assim o suco se espalha e não escorre na tábua.' },
      { title: 'Contra a fibra', text: 'Fatiar a carne no sentido contrário às fibras deixa cada pedaço mais macio.' },
      { title: 'Nomes que enganam', text: 'O bife de chorizo não tem nada de linguiça: é o contrafilé. Bife ancho é o miolo da costela (ribeye), e o assado de tira é a costela cortada em tiras, atravessando os ossos.' },
    ],
  },
  en: {
    story: [LOREM, LOREM_2],
    facts: [
      { title: 'Embers, not flames', text: 'On the grill the meat never touches the fire: it cooks slowly over wood or charcoal embers. That is what gives it a golden crust and a juicy centre.' },
      { title: 'Salt, nothing else', text: 'For a good cut, the classic seasoning is just coarse salt. Chimichurri and salsa criolla come to the table for everyone to add as they like.' },
      { title: 'The fat cap', text: 'Grilling a cut with its fat cap protects the meat and adds flavour. You can always trim it off on your plate.' },
      { title: 'Let it rest', text: 'After the grill, meat rests for a few minutes before slicing, so the juices settle instead of running onto the board.' },
      { title: 'Against the grain', text: 'Slicing meat across the fibres makes every piece more tender.' },
      { title: 'Misleading names', text: 'Bife de chorizo has nothing to do with sausage: it is the sirloin. Bife ancho is the ribeye, and assado de tira is short rib cut in strips across the bones.' },
    ],
  },
  es: {
    story: [LOREM, LOREM_2],
    facts: [
      { title: 'Brasa, no llama', text: 'En la parrilla la carne no toca el fuego: se hace despacio sobre las brasas de leña o carbón. Eso le da la costra dorada y el centro jugoso.' },
      { title: 'Sal y nada más', text: 'Para un buen corte, el condimento clásico es solo sal gruesa. El chimichurri y la salsa criolla van a la mesa para que cada uno use a gusto.' },
      { title: 'La capa de grasa', text: 'Hacer el corte con su capa de grasa protege la carne y le da sabor. Si preferís, la sacás en el plato.' },
      { title: 'El reposo', text: 'Después de la parrilla, la carne reposa unos minutos antes de cortarla, así los jugos se asientan y no se pierden en la tabla.' },
      { title: 'Contra la fibra', text: 'Cortar la carne en sentido contrario a las fibras hace que cada pedazo sea más tierno.' },
      { title: 'Nombres que confunden', text: 'En San Pablo el bife de chorizo se llama contrafilé, el bife ancho es el miolo da costela y el assado de tira es la costela cortada en tiras.' },
    ],
  },
};
