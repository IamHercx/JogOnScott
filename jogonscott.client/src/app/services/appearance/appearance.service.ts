import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, effect, inject, Injectable, signal } from '@angular/core';

export type Appearance = 'system' | 'light' | 'dark';
export const appearanceOptions: readonly Appearance[] = ['system', 'light', 'dark'];
const storageKey = 'jogonscott-appearance';

@Injectable({ providedIn: 'root' })
export class AppearanceService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = this.document.defaultView;
  private readonly media = this.browser?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly selected = signal<Appearance>(this.readPreference());
  private readonly systemDark = signal(this.media?.matches ?? false);

  readonly preference = this.selected.asReadonly();
  readonly theme = computed(() =>
    this.selected() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.selected(),
  );

  constructor() {
    const onChange = (event: MediaQueryListEvent) => this.systemDark.set(event.matches);
    this.media?.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => this.media?.removeEventListener('change', onChange));

    effect(() => {
      const theme = this.theme();
      this.document.documentElement.dataset['theme'] = theme;
      this.document.documentElement.style.colorScheme = theme;
    });
  }

  setPreference(preference: Appearance): void {
    this.selected.set(preference);
    try {
      this.browser?.localStorage.setItem(storageKey, preference);
    } catch {
      // Appearance still works when browser storage is unavailable.
    }
  }

  private readPreference(): Appearance {
    try {
      const value = this.browser?.localStorage.getItem(storageKey);
      if (value === 'light' || value === 'dark') return value;
    } catch {
      // Use the system preference in restricted browser contexts.
    }
    return 'system';
  }
}
