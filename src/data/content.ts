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

export const events: L<{
  lead: string;
  occasionsTitle: string;
  occasions: { title: string; text: string }[];
  howTitle: string;
  how: string;
  cta: string;
  message: string; // pre-typed WhatsApp message; {unit} = unit name
}> = {
  pt: {
    lead: 'Toda comemoração fica melhor em volta de uma boa mesa. Recebemos grupos para aniversários, confraternizações e encontros de família, com cortes na brasa, petiscos para dividir e bar completo.',
    occasionsTitle: 'Para todas as ocasiões',
    occasions: [
      { title: 'Aniversários', text: 'Reserve a mesa para a sua turma e deixe a comida e a bebida com a gente.' },
      { title: 'Empresas', text: 'Fim de ano, meta batida ou só uma pausa com a equipe: um almoço ou jantar fora do escritório.' },
      { title: 'Família e amigos', text: 'Almoço de domingo, despedida, reencontro. Mesa grande e comida farta.' },
    ],
    howTitle: 'Como funciona',
    how: 'Chame a unidade no WhatsApp e conte a data, o número de pessoas e o que você imagina. Nossa equipe responde com as opções disponíveis.',
    cta: 'Planejar meu evento',
    message: 'Olá! Gostaria de organizar um evento na unidade {unit}.',
  },
  en: {
    lead: 'Every celebration is better around a good table. We host groups for birthdays, company events and family gatherings, with cuts from the embers, snacks to share and a full bar.',
    occasionsTitle: 'For every occasion',
    occasions: [
      { title: 'Birthdays', text: 'Book a table for your crowd and leave the food and drinks to us.' },
      { title: 'Companies', text: 'Year-end party, a target hit or just a break with the team: lunch or dinner away from the office.' },
      { title: 'Family and friends', text: 'Sunday lunch, a farewell, a reunion. A big table and plenty of food.' },
    ],
    howTitle: 'How it works',
    how: 'Message the location on WhatsApp with the date, the number of guests and what you have in mind. Our team replies with the available options.',
    cta: 'Plan my event',
    message: 'Hi! I would like to organise an event at the {unit} location.',
  },
  es: {
    lead: 'Todo festejo es mejor alrededor de una buena mesa. Recibimos grupos para cumpleaños, encuentros de empresa y reuniones familiares, con cortes a la brasa, picadas para compartir y barra completa.',
    occasionsTitle: 'Para cada ocasión',
    occasions: [
      { title: 'Cumpleaños', text: 'Reservá la mesa para tu grupo y dejá la comida y la bebida en nuestras manos.' },
      { title: 'Empresas', text: 'Fin de año, un objetivo cumplido o solo una pausa con el equipo: un almuerzo o una cena fuera de la oficina.' },
      { title: 'Familia y amigos', text: 'Almuerzo de domingo, despedida, reencuentro. Mesa grande y comida abundante.' },
    ],
    howTitle: 'Cómo funciona',
    how: 'Escribile a la sede por WhatsApp con la fecha, la cantidad de personas y lo que tenés en mente. Nuestro equipo te responde con las opciones disponibles.',
    cta: 'Organizar mi evento',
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
