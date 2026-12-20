import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppearanceService } from 'services/appearance/appearance.service';
import { SiteHeaderComponent } from './site-header.component';

describe('SiteHeaderComponent', () => {
  afterEach(() => localStorage.removeItem('jogonscott-appearance'));
  it('preserves the approved navigation order and changes the shared theme', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(
      Array.from(element.querySelectorAll('.desktop-nav a')).map((link) =>
        link.textContent?.trim(),
      ),
    ).toEqual(['Race Timeline', 'Training', 'Videos', 'About']);
    element.querySelector<HTMLButtonElement>('.icon-button')?.click();
    await fixture.whenStable();
    const dark = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.appearance-menu button'),
    ).find((button) => button.textContent?.includes('dark'));
    dark?.click();
    expect(TestBed.inject(AppearanceService).preference()).toBe('dark');
  });
});
