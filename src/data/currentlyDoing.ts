import huaweiImg from '../assets/huawei.jpeg';
import syntecxhubCertImg from '../assets/syntecxhub-certificate.png';
import syntecxhubCertPdf from '../assets/Fazil_Hakim_Certificate_syntecxhub.pdf';
import seenCompletionImg from '../assets/seen-training-completion.png';
import type { CarouselItem } from '../components/BoxCarousel';

export type CurrentlyDoingItem = {
  readonly period: string;
  readonly title: string;
  readonly detail: string;
  readonly status: string;
  readonly image?: string;
  readonly imageAlt?: string;
  /** Prefer contain for documents/certificates so text stays readable. */
  readonly imageFit?: 'cover' | 'contain';
  /** Optional link to open the attached document (PDF, etc.). */
  readonly href?: string;
  readonly hrefLabel?: string;
};

/** Recent focus — last ~3 months. Edit here when priorities change. */
export const CURRENTLY_DOING: readonly CurrentlyDoingItem[] = [
  {
    period: 'Dec 2026',
    title: 'Huawei ICT Competition — National Round',
    detail:
      'Selected for the 2026–2027 Huawei Bahrain National Level ICT Competition representing University of Bahrain (1st & 2nd December 2026).',
    status: 'National Round',
    image: huaweiImg,
    imageAlt: 'Certificate of Participation for Fazil Hakim in the 2026–2027 Huawei Bahrain National Level ICT Competition',
    imageFit: 'contain',
    href: huaweiImg,
    hrefLabel: 'View certificate',
  },
  {
    period: 'Sep – Oct 2026',
    title: 'SYNTECXHUB — Backend Internship',
    detail:
      'Completed the Backend Development Internship Program at SYNTECXHUB (9 September – 9 October 2026) with a verified Certificate of Internship.',
    status: 'Completed',
    image: syntecxhubCertImg,
    imageAlt: 'SYNTECXHUB Certificate of Internship in Backend Development for Fazil Hakim',
    imageFit: 'contain',
    href: syntecxhubCertPdf,
    hrefLabel: 'View internship certificate (PDF)',
  },
  {
    period: 'Completed · 6 Sep 2026',
    title: 'Seen Solution — training complete',
    detail:
      'Finished my training internship at The Seen Business Solutions W.L.L. on AI conversation products (Ai-Octopus). Received a Certificate of Training Completion.',
    status: 'Completed',
    image: seenCompletionImg,
    imageAlt: 'Certificate of Training Completion from The Seen Business Solutions for Fazil Hakim',
    imageFit: 'contain',
    href: seenCompletionImg,
    hrefLabel: 'View completion certificate',
  },
];

/** Cube faces for the Currently Doing box carousel. */
export const CURRENTLY_DOING_CAROUSEL: CarouselItem[] = CURRENTLY_DOING.map((item, i) =>
  item.image
    ? {
        id: i,
        type: 'image' as const,
        srcUrl: item.image,
        alt: item.imageAlt ?? item.title,
        label: item.title,
        sublabel: item.status,
        objectFit: item.imageFit ?? 'cover',
      }
    : {
        id: i,
        type: 'card' as const,
        label: item.title,
        sublabel: item.status,
        alt: item.title,
      },
);
