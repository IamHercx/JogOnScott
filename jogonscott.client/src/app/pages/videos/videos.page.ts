import { Component, inject } from '@angular/core';
import { ContentService } from 'services/content/content.service';
import { VideoCardComponent } from '../../utility-components/video-card/video-card.component';

@Component({
  standalone: true,
  selector: 'app-videos',
  imports: [VideoCardComponent],
  templateUrl: './videos.page.html',
  styleUrl: './videos.page.scss',
})
export class VideosPage {
  protected readonly videos = inject(ContentService).videos;
}
