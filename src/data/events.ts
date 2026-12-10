export type Speaker = {
  name: string;
  title: string;
  topic: string;
  description: string;
  discussionPrompt?: string;
  photo?: string;
  linkedinUrl?: string;
  placeholder?: boolean;
};

export type Event = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  startTime?: string;
  endTime?: string;
  dateLabel?: string;
  formatLabel?: string;
  timezone: string;
  speakers: Speaker[];
  agenda: string[];
  eventImage?: string;
  registrationUrl?: string;
  registrationFormId?: string;
  registrationCount?: number;
  registrationStatus: 'open' | 'soon' | 'closed';
  highlights?: string[];
  audience?: string[];
  planning?: boolean;
  past?: boolean;
  published: boolean;
};

export const events: Event[] = [
  {
    id: 'ai-tarvitsee-muutakin-kuin-teknologiaa',
    slug: 'ai-tarvitsee-muutakin-kuin-teknologiaa',
    title: 'AI tarvitsee muutakin kuin teknologiaa',
    subtitle: 'Tuoteajattelu · yhteinen ymmärrys · vastuullinen toteutus',
    description:
      'Tekoälyn hyödyntäminen ei ratkea pelkästään teknisillä valinnoilla. Tapahtumassa keskusteltiin siitä, miten yhteinen ymmärrys, tuoteajattelu ja vastuullinen toteutus tekevät muutoksesta käytännöllistä.',
    startTime: '2026-12-10T11:00:00+02:00',
    endTime: '2026-12-10T12:00:00+02:00',
    timezone: 'Europe/Helsinki',
    speakers: [
      {
        name: 'Jarkko Moilanen',
        title: 'AI ETTÄ! -yhteisön perustaja',
        topic: 'AI-muutos edellyttää siirtymistä projekteista tuotteisiin',
        description:
          'Liiketoiminnan tavoitteista johdetaan käyttötapaukset, datatuotteet, yhteiset semanttiset kyvykkyydet ja uudelleenkäytettävät AI-tuotteet.',
        discussionPrompt: 'Miten omistajuus, rahoitus ja johtaminen muuttuvat?',
        photo: '/images/speakers/jarkko-moilanen.webp',
        linkedinUrl: 'https://www.linkedin.com/in/jarkkomoilanen/',
      },
      {
        name: 'Johannes Hovi',
        title: 'Asiantuntija',
        topic: 'Semanttinen kerros syntyy yhteistyöstä, ei teknologiasta',
        description: 'Miten liiketoiminta ja datatiimit rakentavat yhteistä ymmärrystä?',
        discussionPrompt: 'Miten datatiimien rooli muuttuu palvelupyyntöjen toteuttajasta tuotteiden kehittäjäksi?',
        photo: '/images/speakers/johannes-hovi.webp',
        linkedinUrl: 'https://www.linkedin.com/in/johannes-hovi-010909b/',
      },
      {
        name: 'Katri Harjuveteläinen',
        title: 'Asiantuntija',
        topic: 'Vaatimustenmukaisuus osaksi AI-tuotteen elinkaarta',
        description:
          'Miten EU:n AI Act, standardit ja eri markkinoiden vaatimukset huomioidaan jo tuotteiden suunnittelussa?',
        discussionPrompt: 'Miten vältetään jälkikäteen tehtävä vaatimustenmukaisuuden korjaaminen?',
        photo: '/images/speakers/katri-harjuvetelainen.webp',
        linkedinUrl: 'https://www.linkedin.com/in/katriharjuvetelainen/',
      },
    ],
    agenda: [
      '5 min avaus',
      '3 × 10 min alustukset',
      '20 min keskustelu ja yleisökysymykset',
      '5 min yhteenveto',
    ],
    audience: [
      'Tilaisuus on suunnattu suomalaisille liiketoiminnan, digitalisaation, datan ja tekoälyn kehittämisestä vastaaville johtajille ja asiantuntijoille. Erityisesti niille, jotka pohtivat, miten siirrytään yksittäisistä AI-hankkeista jatkuvasti kehitettäviin tuotteisiin, rakennetaan yhteistä ymmärrystä organisaatiorajojen yli ja huomioidaan tekoälyn vaatimustenmukaisuus osana kehittämistä.',
      'Keskustelussa yhdistyvät liiketoiminnan, tuotejohtamisen, arkkitehtuurin ja AI-hallinnan näkökulmat. Tilaisuus ei edellytä syvällistä teknistä osaamista.',
    ],
    registrationFormId: 'LYjR3h',
    registrationCount: 31,
    registrationStatus: 'closed',
    past: true,
    published: true,
  },
  {
    id: 'tammikuun-2027-tapaaminen',
    slug: 'tammikuun-2027-tapaaminen',
    title: 'Ihminen tekoälyn rinnalla – kuka johtaa, rakentaa ja tarkistaa?',
    subtitle: 'Tekoäly ohjelmistokehityksessä, datatuotteissa ja johtamisessa',
    description:
      'Miten tekoälyn työn voi tarkistaa, missä datatuotteen rakentamisessa tarvitaan ihmistä ja miten henkilöstöä valmennetaan muutokseen? Timo Lehtonen, Jarkko Moilanen ja Markku Rimpelä avaavat keskustelua ohjelmistokehityksen, datatuotteiden ja johtamisen näkökulmista.',
    startTime: '2027-01-19T11:00:00+02:00',
    endTime: '2027-01-19T12:00:00+02:00',
    dateLabel: '19.1.2027 klo 11–12 Suomen aikaa',
    formatLabel: 'Online-tapahtuma · ei tallenneta',
    timezone: 'Europe/Helsinki',
    speakers: [
      {
        name: 'Timo Lehtonen',
        title: 'AI arkkitehti',
        topic: 'AI koodaa, tarvitaanko tarkistusta?',
        description: 'Laki muuttuu, ja AI-agentit päivittävät julkishallinnon verkkopalvelun avointa lähdekoodia (Open Source). Ohjelmistotehtaan (Software Factory) kokoonpanolinjastolla (Assembly line) tehty muutos näyttää valmiilta — mutta voiko siihen luottaa?',
        discussionPrompt: 'Kuka tarkistaa AI:n työn – ja mistä tiedämme, että tarkistus riittää?',
        photo: '/images/speakers/timo-lehtonen.png',
      },
      {
        name: 'Jarkko Moilanen',
        title: 'AI ETTÄ! -yhteisön perustaja',
        topic: 'Tarvitaanko datatuotteen rakentamiseen enää ihmistä?',
        description: 'Miten liiketoimintadokumentista syntyy datatuote OpenMetadatan markkinapaikkaan? Miten AI löytää tarpeeseen sopivaa dataa, ja mitä AI-koodausavustaja saa Jira-tehtävässä?',
        discussionPrompt: 'Missä vaiheessa ihminen tarkistaa työn?',
        photo: '/images/speakers/jarkko-moilanen.webp',
        linkedinUrl: 'https://www.linkedin.com/in/jarkkomoilanen/',
      },
      {
        name: 'Markku Rimpelä',
        title: 'Strategiajohtaja, Hämeenlinnan kaupunki',
        topic: 'Johdettua älyä – älykästä johtamista, AI pitäisikö porukoita valmentaa?',
        description: 'Miten johtaminen muuttuu, kun tekoäly tulee osaksi työtä? Millaisia valmiuksia henkilöstö tarvitsee tekoälyn hyödyntämiseen?',
        discussionPrompt: 'Miten ihmisiä valmennetaan muutokseen käytännössä?',
        photo: '/images/speakers/markku-rimpela.png',
      },
    ],
    agenda: [
      '5 min avaus',
      '3 × 10 min alustukset',
      '20 min keskustelu ja yleisökysymykset',
      '5 min yhteenveto',
    ],
    registrationFormId: 'uASwjO',
    registrationStatus: 'open',
    planning: true,
    published: true,
  },
];

export const getEventById = (id: string | null) => events.find((event) => event.id === id && event.published);

export const formatEventDate = (startTime: string) =>
  new Intl.DateTimeFormat('fi-FI', {
    weekday: 'long',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Helsinki',
  }).format(new Date(startTime));
