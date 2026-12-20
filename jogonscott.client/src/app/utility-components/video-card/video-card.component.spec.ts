import { TestBed } from '@angular/core/testing';
import { ContentService } from 'services/content/content.service';
import { MediaPreferencesService } from 'services/media-preferences/media-preferences.service';
import { VideoCardComponent } from './video-card.component';

describe('VideoCardComponent', () => {
  it('loads a validated TikTok player only after deliberate consent', async () => {
    await TestBed.configureTestingModule({ imports: [VideoCardComponent] }).compileComponents();
    TestBed.inject(MediaPreferencesService).setExternalMediaAllowed(false);
    const fixture = TestBed.createComponent(VideoCardComponent);
    fixture.componentRef.setInput('video', new ContentService().videos[0]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iframe')).toBeNull();
    element.querySelector<HTMLButtonElement>('.play-button')?.click();
    await fixture.whenStable();
    expect(element.querySelector('iframe')).toBeNull();
    element.querySelector<HTMLButtonElement>('.consent .action')?.click();
    await fixture.whenStable();
    expect(element.querySelector('iframe')?.getAttribute('src')).toBe(
      'https://www.tiktok.com/player/v1/7523157875661868310?autoplay=1',
    );
    expect(element.querySelector('a')?.textContent).toContain('Watch on TikTok');
    localStorage.removeItem('jogonscott-external-media');
  });
});
