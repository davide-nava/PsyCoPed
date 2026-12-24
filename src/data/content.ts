/**
 * Editorial content migrated from the legacy Jimdo / Wix sites.
 * Items flagged VERIFY must be completed or confirmed by the practice
 * (the legacy sites only provide section titles for several of them).
 */
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';
import metaProfessionistaImg from '../assets/libro-META-PROFESSIONISTA.jpg';

export interface ContentItem {
  title: string;
  description?: string;
  paragraphs?: string[];
  quote?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  year?: string;
  url?: string;
}

const publicationsText: Record<Locale, ContentItem[]> = {
  it: [
    {
      title: 'IL META PROFESSIONISTA',
      image: metaProfessionistaImg,
      imageAlt: 'Copertina del libro IL META PROFESSIONISTA di Mirko Provini',
      paragraphs: [
        'Con il termine Meta Professionista non si intende solo l’imprenditore o il dirigente di azienda, ma i Meta Professionisti siamo tutti noi, ognuno nel proprio ruolo con la possibilità di esprimere le proprie capacità intellettuali, manuali e organizzative. Il Meta Professionista è colui che raggiunge nella vita la conoscenza fondamentale del proprio talento attraverso la conoscenza di se stesso/a. Non esiste persona al mondo che non sia dotata di un certo e specifico talento, di un dato orientamento. Tutti noi sappiamo però quanto il ritmo di questo pianeta, la sua economia e le sue istituzioni non permettano a chiunque di accedere e sfruttare appieno il proprio talento. La parola talento deriva dal greco “tàlanton” che letteralmente significa “piatto di una bilancia o peso”, ovvero un metro di misura e un peso specifico per confrontarsi. Ognuno di noi, dunque, attraverso la scoperta del proprio talento, ha la possibilità di raggiungere quel peso specifico, quella consapevolezza e quella capacità con le quali potrà meglio confrontarsi, orientarsi e predisporsi al successo nella propria vita.',
        'A tale proposito, il famoso drammaturgo spagnolo Jacinto Benavente affermò:',
      ],
      quote:
        '“Molti pensano che avere talento sia una questione di fortuna; a nessuno viene però in mente che la fortuna possa essere una questione di talento”.',
    },
  ],
  en: [
    {
      title: 'IL META PROFESSIONISTA',
      image: metaProfessionistaImg,
      imageAlt: 'Book cover of IL META PROFESSIONISTA by Mirko Provini',
      paragraphs: [
        'The term Meta Professionista does not refer only to entrepreneurs or company executives: we are all Meta Professionals, each in our own role with the opportunity to express our intellectual, manual and organisational abilities. A Meta Professional is someone who attains fundamental knowledge of their own talent through self-knowledge. There is no person in the world without a specific talent and orientation. Yet we all know how much the pace of this planet, its economy and its institutions prevent everyone from accessing and fully developing their talent. The word talent comes from the Greek “tàlanton”, literally meaning “pan of a scale or weight” — a measure and a specific weight by which to compare oneself. Through discovering our own talent, each of us can reach that specific weight, awareness and capability to better engage with the world, find our direction and prepare for success in life.',
        'In this regard, the renowned Spanish playwright Jacinto Benavente stated:',
      ],
      quote:
        '“Many think that having talent is a matter of luck; yet it never occurs to anyone that luck might be a matter of talent”.',
    },
  ],
};
export const getPublications = (locale: Locale): ContentItem[] => publicationsText[locale];

// VERIFY: add interview titles, outlets, dates and links from the legacy sites.
export const interviews: ContentItem[] = [];

// VERIFY: complete from the legacy Jimdo site ("Discografia", "Progetti Musicali", "Video").
export const discography: ContentItem[] = [];
export const musicProjects: ContentItem[] = [];
export const videos: { title: string; youtubeId: string }[] = [];
