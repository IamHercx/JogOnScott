import { Injectable } from '@angular/core';
import { Race, RaceYear, TrainingPost, Video } from 'models/content.model';
import { races, trainingPosts, videos } from './content.data';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly publishedRaces = races.filter((race) => race.publication === 'published');

  readonly upcomingRaces = this.publishedRaces
    .filter((race) => race.status === 'upcoming')
    .sort((first, second) => (first.date ?? '').localeCompare(second.date ?? ''));

  readonly featuredRace: Race | undefined =
    this.upcomingRaces.find((race) => race.featured) ?? this.upcomingRaces[0];

  readonly archiveYears: readonly RaceYear[] = this.groupArchive();

  readonly trainingPosts = trainingPosts.filter((post) => post.publication === 'published');
  readonly videos = videos.filter((video) => video.publication === 'published');

  getRace(slug: string): Race | undefined {
    return this.publishedRaces.find((race) => race.slug === slug);
  }

  getTrainingPost(slug: string): TrainingPost | undefined {
    return this.trainingPosts.find((post) => post.slug === slug);
  }

  relatedVideos(ids: readonly string[]): readonly Video[] {
    return this.videos.filter((video) => ids.includes(video.id));
  }

  private groupArchive(): RaceYear[] {
    const archive = this.publishedRaces
      .filter((race) => ['finished', 'dnf', 'milestone'].includes(race.status))
      .sort((first, second) => (second.date ?? '').localeCompare(first.date ?? ''));

    const groups = new Map<string, Race[]>();
    for (const race of archive) {
      const year = race.date?.slice(0, 4) ?? 'The beginning';
      const entries = groups.get(year) ?? [];
      entries.push(race);
      groups.set(year, entries);
    }

    return Array.from(groups, ([label, races]) => ({ label, races }));
  }
}

export function raceDateLabel(date: string | null): string {
  if (!date) return 'Where it began';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export function raceRailDate(date: string | null): string {
  if (!date) return 'START';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    timeZone: 'UTC',
  })
    .format(new Date(`${date}T00:00:00Z`))
    .toUpperCase();
}

/** Calendar days until the race in its own time zone, including daylight saving changes. */
export function daysUntilRace(date: string, timeZone: string, now = new Date()): number {
  const today = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  }).formatToParts(now);
  const parts = Object.fromEntries(today.map(({ type, value }) => [type, value]));
  const todayUtc = Date.UTC(
    Number(parts['year']),
    Number(parts['month']) - 1,
    Number(parts['day']),
  );
  const raceUtc = Date.parse(`${date}T00:00:00Z`);
  return Math.round((raceUtc - todayUtc) / 86_400_000);
}
