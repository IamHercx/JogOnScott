import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TrainingPostPage } from './training-post.page';
describe('TrainingPostPage', () => {
  it('resolves the Berlin journal and links to the upcoming race', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'training/:slug', component: TrainingPostPage }])],
    });
    const harness = await RouterTestingHarness.create('/training/road-to-berlin');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Road to Berlin',
    );
    expect(
      harness.routeNativeElement?.querySelector('a[href="/races/berlin-marathon-2027"]'),
    ).toBeTruthy();
  });
});
