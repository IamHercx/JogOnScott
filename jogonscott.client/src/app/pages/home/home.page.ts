import { DOCUMENT } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, daysUntilRace, raceDateLabel } from 'services/content/content.service';
import { RaceTimelineComponent } from '../../utility-components/race-timeline/race-timeline.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink, RaceTimelineComponent],
  styleUrl: './home.page.scss',
  templateUrl: './home.page.html',
})
export class HomePage {
  private readonly content = inject(ContentService);
  private readonly now = signal(new Date());
  protected readonly featured = this.content.featuredRace;
  protected readonly upcoming = this.content.upcomingRaces.filter(
    (race) => race.id !== this.featured?.id,
  );
  protected readonly archive = this.content.archiveYears;
  protected readonly dateLabel = raceDateLabel;
  protected readonly countdown = computed(() =>
    this.featured?.date
      ? daysUntilRace(this.featured.date, this.featured.timeZone, this.now())
      : null,
  );

  constructor() {
    const browser = inject(DOCUMENT).defaultView;
    if (browser) {
      const timer = browser.setInterval(() => this.now.set(new Date()), 60_000);
      inject(DestroyRef).onDestroy(() => browser.clearInterval(timer));
    }
  }
}
