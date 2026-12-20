import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BrandMarkComponent } from './brand-mark.component';
describe('BrandMarkComponent', () => {
  it('links the brand to the homepage', async () => {
    await TestBed.configureTestingModule({
      imports: [BrandMarkComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(BrandMarkComponent);
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.getAttribute('href')).toBe('/');
    expect(link?.textContent).toContain('JogOnScott');
  });
});
