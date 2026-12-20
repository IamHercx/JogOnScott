import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService, raceDateLabel } from 'services/content/content.service';
import { VideoCardComponent } from '../../utility-components/video-card/video-card.component';

@Component({
  standalone: true,
  selector: 'app-race-story',
  imports: [RouterLink, VideoCardComponent],
  templateUrl: './race-story.page.html',
  styleUrl: './race-story.page.scss',
})
export class RaceStoryPage {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(ContentService);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  protected readonly race = computed(() => this.content.getRace(this.params().get('slug') ?? ''));
  protected readonly related = computed(() =>
    this.content.relatedVideos(this.race()?.relatedVideoIds ?? []),
  );
  protected readonly dateLabel = raceDateLabel;
}
