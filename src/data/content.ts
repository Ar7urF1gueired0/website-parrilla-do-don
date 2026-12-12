// Longer page texts (Eventos, Nossa história). Portuguese only.
// DRAFTS written by Claude (2026-12-06) for the user to edit. Only facts used: opened in 2025,
// two units (Vila Leopoldina, Parque Continental), what's on the menu. Fun facts are about grilling in general (no Argentina references: user, 2026-12-07).

// Placeholder until the owner writes the real story (user, 2026-12-07).
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_2 =
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

// Homepage section texts — written by the user (2026-12-07).
export const homeTeasers: { unidades: string; menu: string; eventos: string; historia: string } = {
  unidades: 'Venha conhecer nossas casas. Faça sua reserva na unidade mais perto de você!',
  menu: 'Veja o nosso menu completo. Temos uma variedade de entradas, cortes e bebidas para você escolher.',
  eventos: 'Venha fazer o seu happy hour, festa de aniversário, almoço com clientes ou confraternização com a gente! Mande uma mensagem para o nosso WhatsApp para marcarmos uma data na sua unidade preferida!',
  historia: LOREM,
};

// Homepage Eventos section: four quick facts with icons, under the text (no capacity/price: those differ per unit).
export const homeEventFacts: { icon: 'mapPin' | 'users' | 'beer' | 'cake'; text: string }[] = [
  { icon: 'mapPin', text: 'Leopoldina e Continental' },
  { icon: 'beer', text: 'Happy hour' },
  { icon: 'cake', text: 'Aniversários' },
  { icon: 'users', text: 'Confraternizações' },
];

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

export const events: {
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
} = {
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
};

export const history: { story: string[]; facts: { title: string; text: string }[] } = {
  story: [LOREM, LOREM_2],
  facts: [
    { title: 'Brasa, não chama', text: 'Na grelha, a carne não encosta no fogo: assa devagar sobre as brasas de lenha ou carvão. É isso que deixa a casquinha dourada e o miolo suculento.' },
    { title: 'Sal e mais nada', text: 'Para um bom corte, o tempero clássico é só sal grosso. Chimichurri e salsa criolla vão à mesa para cada um usar como quiser.' },
    { title: 'A capa de gordura', text: 'Assar o corte com a capa de gordura protege a carne e dá sabor. Se preferir, é só retirar no prato.' },
    { title: 'Hora do descanso', text: 'Depois da grelha, a carne descansa alguns minutos antes de ser fatiada. Assim o suco se espalha e não escorre na tábua.' },
    { title: 'Contra a fibra', text: 'Fatiar a carne no sentido contrário às fibras deixa cada pedaço mais macio.' },
    { title: 'Nomes que enganam', text: 'O bife de chorizo não tem nada de linguiça: é o contrafilé. Bife ancho é o miolo da costela (ribeye), e o assado de tira é a costela cortada em tiras, atravessando os ossos.' },
  ],
};
