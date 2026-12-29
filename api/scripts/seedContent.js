// Textele scrise de mana pentru datele de test. Faker genereaza doar persoanele si alegerile.

export const CATEGORIES = [
  {
    id: 'seed-cat-workshop',
    name: 'Workshop',
    description: 'Sesiuni practice, în grupuri mici',
    color: '#7C4DFF',
    titles: [
      'Workshop Vue 3 și Pinia',
      'Introducere în Git și GitHub',
      'Primul tău API cu Express',
      'Design de interfețe în Figma',
      'Fotografie cu telefonul',
      'Scrie un CV care convinge',
      'Baze de date NoSQL în practică',
    ],
  },
  {
    id: 'seed-cat-hackathon',
    name: 'Hackathon',
    description: 'Competiții în echipă, de la idee la prototip',
    color: '#E53935',
    titles: [
      'Hackathon pentru orașe verzi',
      'Hack the Campus',
      'Maratonul aplicațiilor mobile',
      'Hackathon de educație digitală',
      'Provocarea datelor deschise',
      'Game Jam studențesc',
      'Hackathon pentru sănătate',
    ],
  },
  {
    id: 'seed-cat-conferinta',
    name: 'Conferință',
    description: 'Prezentări și discuții cu specialiști',
    color: '#1E88E5',
    titles: [
      'Conferința de tehnologii web',
      'Viitorul inteligenței artificiale',
      'Antreprenoriat în studenție',
      'Securitate cibernetică pentru toți',
      'Economia digitală',
      'Femei în tehnologie',
      'Cariere în analiza datelor',
    ],
  },
  {
    id: 'seed-cat-concert',
    name: 'Concert',
    description: 'Muzică live, de la rock la clasic',
    color: '#FB8C00',
    titles: [
      'Seară de rock studențesc',
      'Jazz la subsol',
      'Concert de colinde',
      'Trupe noi pe scenă',
      'Muzică de film cu orchestra',
      'Acustic în bibliotecă',
      'Balul bobocilor',
    ],
  },
  {
    id: 'seed-cat-sport',
    name: 'Sport',
    description: 'Competiții și mișcare pentru toate nivelurile',
    color: '#43A047',
    titles: [
      'Crosul studenților',
      'Turneu de fotbal în sală',
      'Yoga în parc',
      'Cupa facultăților la baschet',
      'Drumeție pe Valea Prahovei',
      'Turneu de tenis de masă',
      'Escaladă pentru începători',
    ],
  },
  {
    id: 'seed-cat-teatru',
    name: 'Teatru',
    description: 'Spectacole și improvizație',
    color: '#D81B60',
    titles: [
      'Seară de improvizație',
      'O scrisoare pierdută',
      'Teatru într-un act',
      'Monologuri studențești',
      'Stand-up la cantină',
      'Atelier deschis de actorie',
      'Gala trupelor de teatru',
    ],
  },
];

export const VENUES = [
  { name: 'Aula Magna ASE', address: 'Piața Romană 6', city: 'București' },
  { name: 'Biblioteca Centrală Universitară', address: 'Strada Boteanu 1', city: 'București' },
  { name: 'Sala Polivalentă', address: 'Calea Piscului 10', city: 'București' },
  { name: 'Parcul Tineretului', address: 'Bulevardul Tineretului', city: 'București' },
  { name: 'Casa de Cultură a Studenților', address: 'Piața Lucian Blaga 1-3', city: 'Cluj-Napoca' },
  { name: 'Parcul Central', address: 'Aleea Mihai Eminescu', city: 'Cluj-Napoca' },
  { name: 'Casa de Cultură a Studenților', address: 'Piața Mihai Eminescu', city: 'Iași' },
];

export const ORGANIZERS = [
  { id: 'seed-org-1', displayName: 'Clubul de Informatică' },
  { id: 'seed-org-2', displayName: 'Asociația Studenților' },
];
