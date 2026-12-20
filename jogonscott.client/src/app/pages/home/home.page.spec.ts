import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home.page';

describe('HomePage', () => {
  it('features Berlin and the published race archive', async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Berlin Marathon');
    expect(element.querySelector('.featured-date')?.textContent).toContain('26 September 2027');
    expect(element.querySelector('#race-timeline h2')?.textContent).toContain('Race Timeline');
    expect(element.querySelectorAll('.timeline-row')).toHaveLength(18);
  });
});
