import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContentService } from 'services/content/content.service';
import { RaceTimelineComponent, timelineExpansion } from './race-timeline.component';

describe('RaceTimelineComponent', () => {
  it('shows completed races and DNF status without displaying a finish duration for the DNF', async () => {
    await TestBed.configureTestingModule({
      imports: [RaceTimelineComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(RaceTimelineComponent);
    fixture.componentRef.setInput('years', new ContentService().archiveYears);
    await fixture.whenStable();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.race-card');
    expect(cards[0].textContent).toContain('Dundee Half Marathon');
    expect(cards[0].textContent).toContain('Strava activity time');
    expect(cards[1].textContent).toContain('DNF');
    expect(cards[1].textContent).not.toContain('2:06:11');
  });
});

describe('timelineExpansion', () => {
  it('reaches full width at focus and reverses symmetrically', () => {
    expect(timelineExpansion(0, 900)).toBe(1);
    expect(timelineExpansion(500, 900)).toBe(0);
    expect(timelineExpansion(150, 900)).toBeGreaterThan(0);
    expect(timelineExpansion(150, 900)).toBeLessThan(1);
    expect(timelineExpansion(-150, 900)).toBe(timelineExpansion(150, 900));
  });
});
