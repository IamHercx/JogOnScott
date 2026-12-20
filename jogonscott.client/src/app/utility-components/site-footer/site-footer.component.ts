import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppearanceService, appearanceOptions } from 'services/appearance/appearance.service';
import { MediaPreferencesService } from 'services/media-preferences/media-preferences.service';
import { BrandMarkComponent } from '../brand-mark/brand-mark.component';

@Component({
  standalone: true,
  selector: 'app-site-footer',
  imports: [RouterLink, BrandMarkComponent],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
})
export class SiteFooterComponent {
  protected readonly appearance = inject(AppearanceService);
  private readonly mediaPreferences = inject(MediaPreferencesService);
  protected readonly options = appearanceOptions;
  protected readonly year = new Date().getFullYear();
  protected readonly mediaAllowed = signal(false);

  protected openCookieSettings(dialog: HTMLDialogElement): void {
    this.mediaAllowed.set(this.mediaPreferences.externalMediaAllowed());
    dialog.showModal();
  }

  protected saveCookieSettings(dialog: HTMLDialogElement): void {
    this.mediaPreferences.setExternalMediaAllowed(this.mediaAllowed());
    dialog.close();
  }
}
