import { TestBed } from '@angular/core/testing';
import { AppearanceService } from './appearance.service';

describe('AppearanceService', () => {
  beforeEach(() => localStorage.removeItem('jogonscott-appearance'));
  afterEach(() => localStorage.removeItem('jogonscott-appearance'));

  it('defaults to System and persists an explicit choice', () => {
    const appearance = TestBed.inject(AppearanceService);
    expect(appearance.preference()).toBe('system');
    appearance.setPreference('dark');
    expect(appearance.theme()).toBe('dark');
    expect(localStorage.getItem('jogonscott-appearance')).toBe('dark');
  });
});
