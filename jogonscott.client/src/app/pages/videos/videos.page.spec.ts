import { TestBed } from '@angular/core/testing';
import { VideosPage } from './videos.page';
describe('VideosPage', () => {
  it('shows the three selected posts without loading third-party iframes automatically', async () => {
    await TestBed.configureTestingModule({ imports: [VideosPage] }).compileComponents();
    const fixture = TestBed.createComponent(VideosPage);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('app-video-card')).toHaveLength(3);
    expect(element.querySelectorAll('iframe')).toHaveLength(0);
  });
});
