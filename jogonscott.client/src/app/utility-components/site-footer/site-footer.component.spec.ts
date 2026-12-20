import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppearanceService } from 'services/appearance/appearance.service';
import { SiteFooterComponent } from './site-footer.component';

describe('SiteFooterComponent', () => {
  afterEach(() => localStorage.removeItem('jogonscott-appearance'));
  it("shows all appearance choices and links to Scott's supplied Strava profile", async () => {
    await TestBed.configureTestingModule({
      imports: [SiteFooterComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(SiteFooterComponent);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(
      Array.from(element.querySelectorAll('.segments button')).map((button) =>
        button.textContent?.trim(),
      ),
    ).toEqual(['system', 'light', 'dark']);
    expect(
      element.querySelector<HTMLAnchorElement>(
        'a[href="https://www.strava.com/athletes/124356936"]',
      ),
    ).toBeTruthy();
    element.querySelectorAll<HTMLButtonElement>('.segments button')[1].click();
    expect(TestBed.inject(AppearanceService).preference()).toBe('light');
  });
});
