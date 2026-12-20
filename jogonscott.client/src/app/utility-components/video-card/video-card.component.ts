import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Video } from 'models/content.model';
import { MediaPreferencesService } from 'services/media-preferences/media-preferences.service';

@Component({
  standalone: true,
  selector: 'app-video-card',
  templateUrl: './video-card.component.html',
  styleUrl: './video-card.component.scss',
})
export class VideoCardComponent {
  readonly video = input.required<Video>();
  private readonly sanitizer = inject(DomSanitizer);
  private readonly preferences = inject(MediaPreferencesService);
  private readonly requested = signal(false);
  private readonly allowedOnce = signal(false);
  protected readonly needsConsent = computed(
    () => this.requested() && !this.preferences.externalMediaAllowed() && !this.allowedOnce(),
  );
  protected readonly playerUrl = computed(() => {
    if (!this.requested() || this.needsConsent()) return null;
    const { id } = this.video();
    if (!/^\d{19}$/.test(id)) return null;
    // The validated numeric ID is inserted into TikTok's fixed player origin.
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.tiktok.com/player/v1/${id}?autoplay=1`,
    );
  });

  protected play(): void {
    this.requested.set(true);
  }

  protected loadOnce(): void {
    this.allowedOnce.set(true);
  }

  protected cancel(): void {
    this.requested.set(false);
    this.allowedOnce.set(false);
  }
}
