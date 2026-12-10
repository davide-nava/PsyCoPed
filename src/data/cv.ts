import type { Locale } from '../i18n';

export interface CvItem {
  /** HTML-free segments; `strong` or `em` rendered by template when needed via structured parts */
  prefix?: string;
  emphasis?: string;
  emphasisType?: 'strong' | 'em';
  suffix?: string;
  accent?: boolean;
}

export interface CvSection {
  id: string;
  title: string;
  subtitle?: string;
  iconPaths: string[];
  items: CvItem[];
}

const ICONS = {
  shield: [
    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    'm9 12 2 2 4-4',
  ],
  cap: [
    'M22 10v6M2 10l10-5 10 5-10 5z',
    'M6 12v5c3 3 9 3 12 0v-5',
  ],
  award: [
    'M12 8a6 6 0 1 0 0 .01',
    'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11',
  ],
  book: [
    'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
  ],
};

const cvData: Record<Locale, CvSection[]> = {
  it: [
    {
      id: 'registrations',
      title: 'Iscrizioni, Albi e Affiliazioni',
      iconPaths: ICONS.shield,
      items: [
        { prefix: 'Psicologo Clinico regolarmente iscritto all’Albo dell’Ordine degli Psicologi della Regione Lombardia con il n. ', emphasis: '24451', emphasisType: 'strong', suffix: '.' },
        { prefix: 'Iscritto al Registro Nazionale per Coach Professionisti con il n. ', emphasis: 'B-0363A - CPC', emphasisType: 'strong', suffix: '.' },
        { prefix: 'Socio onorario della Società Psicologi in Area Neuropsicologica (SPAN).' },
        { prefix: 'Membro dell’UNPE (Unione Pedagogisti).' },
        { prefix: 'Membro terapista accreditato presso la CTAA (Complementary Therapists Accredited Association, membership number: ', emphasis: '10663169', emphasisType: 'strong', suffix: ').' },
        { prefix: 'Dal 2024 membro associato della prestigiosa Parapsychological Association, organizzazione internazionale formata da scienziati, ricercatori e professori universitari che studiano scientificamente fenomeni paranormali (medianità, psicodinamica, psicocinesi, esperienze di pre-morte, ecc.).' },
      ],
    },
    {
      id: 'education',
      title: 'Formazione Accademica',
      subtitle: 'Conseguita presso l’Università Cattolica del Sacro Cuore di Milano e l’Università Niccolò Cusano di Roma',
      iconPaths: ICONS.cap,
      items: [
        { prefix: 'Laurea Triennale in Scienze dei Fenomeni Sociali e dei Processi Organizzativi (Facoltà di Sociologia).' },
        { prefix: 'Laurea Magistrale in Pedagogia (Facoltà di Scienze della Formazione) con tesi a carattere neuroscientifico dal titolo: ', emphasis: '“La neurobiologia della depressione”', emphasisType: 'em', suffix: '.' },
        { prefix: 'Laurea Magistrale in Psicologia Clinica e della Riabilitazione (Facoltà di Psicologia) con tesi a carattere neuropsicologico dal titolo: ', emphasis: '“Ipnosi: dalla neurofisiologia all’integrazione nella CBT (Cognitive Behaviour Therapy) nel trattamento depressivo MDD”', emphasisType: 'em', suffix: '.' },
      ],
    },
    {
      id: 'certifications',
      title: 'Master, Specializzazioni e Certificazioni',
      iconPaths: ICONS.award,
      items: [
        { prefix: 'Master (Mhs) in Neuropsicologia Clinica presso l\'Istituto Spazio Iris di Milano, con tirocinio professionale presso l\'ambulatorio di Neuropsicologia / valutazione cognitiva del Centro di Riabilitazione "Le Terrazze" di Cunardo.' },
        { prefix: 'Professional Certificate in Psicopatologia Clinica presso il Centro Universitario Internazionale di Arezzo.' },
        { prefix: 'Master in Professional Coaching presso il Centro Universitario Internazionale di Arezzo.' },
        { prefix: 'Formazione come Ipnologo presso l’Accademia di Psicotecnica di Milano e in Ipnosi Clinica presso il Centro di Medicina Psicosomatica sempre a Milano.' },
        { prefix: 'Certificazione come EFT/TFT Tapping Master Practitioner presso “The Priority Academy”.' },
        { prefix: 'Certificazione come Cognitive Motor Trainer presso l’Istituto ITARD (Scuola di Pedagogia Clinica ed Ente accreditato MIUR – Membro British Association Dyslexia) per i trattamenti abilitativi per la disprassia e la dislessia.' },
      ],
    },
    {
      id: 'consulting',
      title: 'Attività Consulenziale, Formazione, Pubblicazioni e Riconoscimenti',
      iconPaths: ICONS.book,
      items: [
        { prefix: 'Consulente senior e assessor nel settore dell’analisi, dello sviluppo delle competenze, dei talenti e della gestione dello sviluppo delle carriere professionali.' },
        { prefix: 'Consulente, docente e formatore per le attività didattiche e di coaching per le quali collabora attivamente con fondazioni, imprese, associazioni nazionali e internazionali.' },
        { prefix: 'Autore del libro ', emphasis: '“IL META PROFESSIONISTA - alla ricerca delle correnti ascensionali”', emphasisType: 'em', suffix: ', meta-trattato psicologico multidisciplinare di crescita personale dedicato a tutti i professionisti.' },
        { prefix: 'Autore di diversi progetti formativi, culturali e seminari intensivi, in Italia e all’estero, dedicati all’empowerment professionale e alla crescita personale.' },
        { prefix: 'Nominato e insignito direttamente dall’artista internazionale Massinissa Askeur del ', emphasis: 'Premio Ceresio per la Cultura 2024', emphasisType: 'strong', suffix: ' per le sue attività di divulgazione e ricerca.', accent: true },
      ],
    },
  ],
  en: [
    {
      id: 'registrations',
      title: 'Registrations, Boards and Affiliations',
      iconPaths: ICONS.shield,
      items: [
        { prefix: 'Clinical Psychologist registered with the Order of Psychologists of the Lombardy Region (OPL), no. ', emphasis: '24451', emphasisType: 'strong', suffix: '.' },
        { prefix: 'Registered in the National Register for Professional Coaches, no. ', emphasis: 'B-0363A - CPC', emphasisType: 'strong', suffix: '.' },
        { prefix: 'Honorary Member of the Società Psicologi in Area Neuropsicologica (SPAN).' },
        { prefix: 'Member of UNPE (Unione Pedagogisti).' },
        { prefix: 'Accredited Therapist Member of CTAA (Complementary Therapists Accredited Association, membership number: ', emphasis: '10663169', emphasisType: 'strong', suffix: ').' },
        { prefix: 'Since 2024, Associate Member of the Parapsychological Association, an international organisation of scientists, researchers and university professors scientifically studying paranormal phenomena (mediumship, psychodynamics, psychokinesis, near-death experiences, etc.).' },
      ],
    },
    {
      id: 'education',
      title: 'Academic Education',
      subtitle: 'Completed at Università Cattolica del Sacro Cuore (Milan) and Università Niccolò Cusano (Rome)',
      iconPaths: ICONS.cap,
      items: [
        { prefix: 'Bachelor’s Degree in Social Phenomena and Organisational Processes (Faculty of Sociology).' },
        { prefix: 'Master’s Degree in Pedagogy (Faculty of Education) with a neuroscientific thesis entitled: ', emphasis: '“La neurobiologia della depressione”', emphasisType: 'em', suffix: ' (The Neurobiology of Depression).' },
        { prefix: 'Master’s Degree in Clinical and Rehabilitation Psychology (Faculty of Psychology) with a neuropsychological thesis entitled: ', emphasis: '“Ipnosi: dalla neurofisiologia all’integrazione nella CBT (Cognitive Behaviour Therapy) nel trattamento depressivo MDD”', emphasisType: 'em', suffix: '.' },
      ],
    },
    {
      id: 'certifications',
      title: 'Master’s Degrees, Specialisations and Certifications',
      iconPaths: ICONS.award,
      items: [
        { prefix: 'Master (Mhs) in Clinical Neuropsychology at Istituto Spazio Iris in Milan, with professional internship at the Neuropsychology / Cognitive Assessment clinic of the "Le Terrazze" Rehabilitation Centre in Cunardo.' },
        { prefix: 'Professional Certificate in Clinical Psychopathology at Centro Universitario Internazionale in Arezzo.' },
        { prefix: 'Master in Professional Coaching at Centro Universitario Internazionale in Arezzo.' },
        { prefix: 'Training as Hypnologist at Accademia di Psicotecnica in Milan and in Clinical Hypnosis at Centro di Medicina Psicosomatica in Milan.' },
        { prefix: 'Certification as EFT/TFT Tapping Master Practitioner at “The Priority Academy”.' },
        { prefix: 'Certification as Cognitive Motor Trainer at Istituto ITARD (School of Clinical Pedagogy and MIUR-accredited body – Member of the British Dyslexia Association) for rehabilitative treatments of dyspraxia and dyslexia.' },
      ],
    },
    {
      id: 'consulting',
      title: 'Consulting, Training, Publications and Awards',
      iconPaths: ICONS.book,
      items: [
        { prefix: 'Senior consultant and assessor in competency analysis, talent development and professional career management.' },
        { prefix: 'Consultant, lecturer and trainer for teaching and coaching activities, actively collaborating with foundations, companies, and national and international associations.' },
        { prefix: 'Author of the book ', emphasis: '“IL META PROFESSIONISTA - alla ricerca delle correnti ascensionali”', emphasisType: 'em', suffix: ', a multidisciplinary psychological meta-treatise on personal growth dedicated to all professionals.' },
        { prefix: 'Author of several educational and cultural projects and intensive seminars, in Italy and abroad, dedicated to professional empowerment and personal growth.' },
        { prefix: 'Nominated and awarded directly by international artist Massinissa Askeur with the ', emphasis: 'Premio Ceresio per la Cultura 2024', emphasisType: 'strong', suffix: ' for his outreach and research activities.', accent: true },
      ],
    },
  ],
};

export function getCvSections(locale: Locale): CvSection[] {
  return cvData[locale];
}
