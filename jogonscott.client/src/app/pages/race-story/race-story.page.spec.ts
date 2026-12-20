import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { RaceStoryPage } from './race-story.page';
describe('RaceStoryPage', () => {
  it('resolves a published race and excludes draft race details', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'races/:slug', component: RaceStoryPage }])],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/races/dundee-half-marathon-2025');
    expect(harness.routeNativeElement?.textContent).toContain('Dundee Half Marathon');
    expect(harness.routeNativeElement?.textContent).toContain('2:12:26');
    await harness.navigateByUrl('/races/forfar-10k-unverified');
    expect(harness.routeNativeElement?.textContent).toContain('Race story unavailable');
  });
});
