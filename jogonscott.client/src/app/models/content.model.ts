export interface HeroAsset {
  readonly src: string;
  readonly alt: string;
  readonly position: string;
}

export type RaceStatus = 'upcoming' | 'finished' | 'dnf' | 'milestone' | 'needs-verification';
export type PublicationStatus = 'published' | 'draft';

export interface Race {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly date: string | null;
  readonly timeZone: string;
  readonly distanceCategory: string;
  readonly status: RaceStatus;
  readonly publication: PublicationStatus;
  readonly featured: boolean;
  readonly entryConfirmed?: boolean;
  readonly hero: HeroAsset;
  readonly summary: string;
  readonly story: readonly string[];
  readonly officialFinishTime?: string;
  readonly stravaActivityTime?: string;
  readonly stravaDistanceKm?: number;
  readonly stravaUrl?: string;
  readonly sourceUrl?: string;
  readonly sourceNote?: string;
  readonly relatedVideoIds: readonly string[];
}

export interface RaceYear {
  readonly label: string;
  readonly races: readonly Race[];
}

export interface Video {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly poster: HeroAsset;
  readonly caption: string;
  readonly publication: PublicationStatus;
}

export interface TrainingPost {
  readonly slug: string;
  readonly title: string;
  readonly publicationDate: string | null;
  readonly publication: PublicationStatus;
  readonly hero: HeroAsset;
  readonly summary: string;
  readonly body: readonly string[];
  readonly tags: readonly string[];
  readonly relatedRaceSlug?: string;
  readonly relatedVideoIds: readonly string[];
}
