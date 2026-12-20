import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  NgZone,
  OnDestroy,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { RaceYear } from 'models/content.model';
import { raceDateLabel, raceRailDate } from 'services/content/content.service';

/** Ease from the resting width to full width, with a small stable focus zone. */
export function timelineExpansion(distance: number, viewportHeight: number): number {
  const focusZone = Math.min(44, viewportHeight * 0.06);
  const range = Math.max(focusZone + 1, viewportHeight * 0.43);
  const progress =
    1 - Math.min(1, Math.max(0, (Math.abs(distance) - focusZone) / (range - focusZone)));
  return progress * progress * (3 - 2 * progress);
}

@Component({
  standalone: true,
  selector: 'app-race-timeline',
  imports: [RouterLink],
  templateUrl: './race-timeline.component.html',
  styleUrl: './race-timeline.component.scss',
})
export class RaceTimelineComponent implements AfterViewInit, OnDestroy {
  readonly years = input.required<readonly RaceYear[]>();
  protected readonly dateLabel = raceDateLabel;
  protected readonly railDate = raceRailDate;
  private readonly browser = inject(DOCUMENT).defaultView;
  private readonly zone = inject(NgZone);
  private frame: number | null = null;

  @ViewChildren('timelineRow', { read: ElementRef })
  private rows!: QueryList<ElementRef<HTMLElement>>;

  private readonly scheduleUpdate = () => {
    if (!this.browser || this.frame !== null) return;
    this.frame = this.browser.requestAnimationFrame(() => {
      this.frame = null;
      this.updateRows();
    });
  };

  ngAfterViewInit(): void {
    if (!this.browser?.requestAnimationFrame) return;
    this.zone.runOutsideAngular(() => {
      this.browser!.addEventListener('scroll', this.scheduleUpdate, { passive: true });
      this.browser!.addEventListener('resize', this.scheduleUpdate);
      this.scheduleUpdate();
    });
  }

  ngOnDestroy(): void {
    this.browser?.removeEventListener('scroll', this.scheduleUpdate);
    this.browser?.removeEventListener('resize', this.scheduleUpdate);
    if (this.frame !== null) this.browser?.cancelAnimationFrame(this.frame);
  }

  private updateRows(): void {
    const height = this.browser?.innerHeight ?? 0;
    const focus = height * 0.54;
    const measurements = this.rows.map(({ nativeElement }) => {
      // Measure the stable row, so a changing card width cannot move its focus point.
      const bounds = nativeElement.getBoundingClientRect();
      return { nativeElement, distance: bounds.top + bounds.height / 2 - focus };
    });
    const nearest = measurements.reduce<number>(
      (minimum, entry) => Math.min(minimum, Math.abs(entry.distance)),
      Infinity,
    );
    for (const { nativeElement, distance } of measurements) {
      const progress = timelineExpansion(distance, height);
      nativeElement.style.setProperty('--expansion', progress.toFixed(4));
      nativeElement.dataset['focused'] = String(progress > 0 && Math.abs(distance) === nearest);
    }
  }
}
