import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SiteInfoPage } from './site-info.page';
describe('SiteInfoPage', () => {
  it('identifies illustrative media and links to its sources', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'attributions', component: SiteInfoPage, data: { info: 'attributions' } },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create('/attributions');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Attributions');
    expect(harness.routeNativeElement?.textContent).toContain('AI-generated');
    expect(harness.routeNativeElement?.querySelector('a[href="/fonts/OFL.txt"]')).toBeTruthy();
  });
});
