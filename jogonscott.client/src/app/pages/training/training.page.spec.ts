import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TrainingPage } from './training.page';
describe('TrainingPage', () => {
  it('links to the Road to Berlin journal', async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingPage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(TrainingPage);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('a')?.getAttribute('href')).toBe(
      '/training/road-to-berlin',
    );
  });
});
