import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

const storageKey = 'jogonscott-external-media';

@Injectable({ providedIn: 'root' })
export class MediaPreferencesService {
  private readonly browser = inject(DOCUMENT).defaultView;
  private readonly allowed = signal(this.readPreference());
  readonly externalMediaAllowed = this.allowed.asReadonly();

  setExternalMediaAllowed(allowed: boolean): void {
    this.allowed.set(allowed);
    try {
      this.browser?.localStorage.setItem(storageKey, String(allowed));
    } catch {
      // The preference remains available for the current session.
    }
  }

  private readPreference(): boolean {
    try {
      return this.browser?.localStorage.getItem(storageKey) === 'true';
    } catch {
      return false;
    }
  }
}
