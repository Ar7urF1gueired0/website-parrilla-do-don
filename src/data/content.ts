import type { Lang } from '../i18n/ui';

// Longer page texts (Eventos, Nossa história), one version per language.
// DRAFTS written by Claude (2026-12-06) for the user to edit. Only facts used: opened in 2025,
// two units (Vila Leopoldina, Parque Continental), what's on the menu. Fun facts are about parrilla in general.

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
    lead: 'Comemorar em volta da parrilla é tradição argentina. Recebemos grupos para aniversários, confraternizações e encontros de família, com cortes na brasa, petiscos para dividir e bar completo.',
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
    lead: 'Celebrating around the parrilla is an Argentine tradition. We host groups for birthdays, company events and family gatherings, with cuts from the embers, snacks to share and a full bar.',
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
    lead: 'Festejar alrededor de la parrilla es tradición argentina. Recibimos grupos para cumpleaños, encuentros de empresa y reuniones familiares, con cortes a la brasa, picadas para compartir y barra completa.',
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
      { title: 'Parrilla, asado, asador', text: 'Parrilla é a grelha. Asado é o encontro (e a comida) em volta dela. Asador, ou parrillero, é quem cuida do fogo.' },
      { title: 'Brasa, não chama', text: 'Na parrilla a carne não encosta no fogo: assa devagar sobre as brasas de lenha ou carvão, que vão sendo puxadas para baixo da grelha.' },
      { title: 'Sal e mais nada', text: 'O tempero clássico é só sal grosso. Chimichurri e salsa criolla vão à mesa para cada um usar como quiser.' },
      { title: 'Primeiro, os embutidos', text: 'O asado costuma começar pelo chorizo e pela morcilla. O chorizo no pão com chimichurri é o famoso choripán.' },
      { title: 'Nomes que enganam', text: 'O bife de chorizo não tem nada de linguiça: é o contrafilé. Bife ancho é o miolo da costela (ribeye), e o asado de tira é a costela cortada em tiras, atravessando os ossos.' },
      { title: 'Um aplauso para o asador', text: 'Na Argentina, no fim do asado, é costume puxar uma salva de palmas para quem cuidou da parrilla.' },
    ],
  },
  en: {
    story: [LOREM, LOREM_2],
    facts: [
      { title: 'Parrilla, asado, asador', text: 'The parrilla is the grill. The asado is the gathering (and the meal) around it. The asador, or parrillero, is the one in charge of the fire.' },
      { title: 'Embers, not flames', text: 'On a parrilla the meat never touches the fire: it cooks slowly over wood or charcoal embers, raked under the grill as they form.' },
      { title: 'Salt, nothing else', text: 'The classic seasoning is just coarse salt. Chimichurri and salsa criolla come to the table for everyone to add as they like.' },
      { title: 'Sausages first', text: 'An asado usually starts with chorizo and morcilla (blood sausage). Chorizo in bread with chimichurri is the famous choripán.' },
      { title: 'Misleading names', text: 'Bife de chorizo has nothing to do with sausage: it is the sirloin. Bife ancho is the ribeye, and asado de tira is short rib cut in strips across the bones.' },
      { title: 'A round of applause', text: 'In Argentina, at the end of an asado, it is customary to give the asador a round of applause.' },
    ],
  },
  es: {
    story: [LOREM, LOREM_2],
    facts: [
      { title: 'Parrilla, asado, asador', text: 'La parrilla es la grilla. El asado es el encuentro (y la comida) a su alrededor. El asador, o parrillero, es quien se encarga del fuego.' },
      { title: 'Brasa, no llama', text: 'En la parrilla la carne no toca el fuego: se hace despacio sobre las brasas de leña o carbón, que se van arrimando debajo de la grilla.' },
      { title: 'Sal y nada más', text: 'El condimento clásico es solo sal gruesa. El chimichurri y la salsa criolla van a la mesa para que cada uno use a gusto.' },
      { title: 'Primero, los embutidos', text: 'El asado suele arrancar con chorizo y morcilla. El chorizo en pan con chimichurri es el famoso choripán.' },
      { title: 'En Brasil, otros nombres', text: 'En San Pablo el bife de chorizo se llama contrafilé, el bife ancho es el miolo da costela y el asado de tira es la costela cortada en tiras.' },
      { title: 'Un aplauso para el asador', text: 'Al final del asado, no puede faltar el aplauso para quien estuvo al frente de la parrilla.' },
    ],
  },
};
