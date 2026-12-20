import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from 'services/content/content.service';
import { VideoCardComponent } from '../../utility-components/video-card/video-card.component';

@Component({
  standalone: true,
  selector: 'app-training-post',
  imports: [RouterLink, VideoCardComponent],
  templateUrl: './training-post.page.html',
  styleUrl: './training-post.page.scss',
})
export class TrainingPostPage {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(ContentService);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  protected readonly post = computed(() =>
    this.content.getTrainingPost(this.params().get('slug') ?? ''),
  );
  protected readonly related = computed(() =>
    this.content.relatedVideos(this.post()?.relatedVideoIds ?? []),
  );
}
