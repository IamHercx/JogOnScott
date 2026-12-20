import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AboutPage } from './about.page';
describe('AboutPage', () => {
  it("describes Scott's running origin and the Berlin build-up", async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(AboutPage);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Couch to 5K');
    expect(element.querySelector('a[href="/training/road-to-berlin"]')).toBeTruthy();
  });
});
