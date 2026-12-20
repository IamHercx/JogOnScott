import { Component, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  Appearance,
  AppearanceService,
  appearanceOptions,
} from 'services/appearance/appearance.service';
import { BrandMarkComponent } from '../brand-mark/brand-mark.component';

@Component({
  standalone: true,
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, BrandMarkComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  protected readonly appearance = inject(AppearanceService);
  private readonly element = inject(ElementRef<HTMLElement>);
  protected readonly options = appearanceOptions;
  protected readonly mobileOpen = signal(false);
  protected readonly appearanceOpen = signal(false);
  private readonly appearanceTrigger =
    viewChild<ElementRef<HTMLButtonElement>>('appearanceTrigger');
  private readonly mobileTrigger = viewChild<ElementRef<HTMLButtonElement>>('mobileTrigger');

  protected toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
    this.appearanceOpen.set(false);
  }

  protected toggleAppearance(): void {
    this.appearanceOpen.update((open) => !open);
  }

  protected selectAppearance(value: Appearance): void {
    this.appearance.setPreference(value);
    if (this.appearanceOpen()) this.appearanceTrigger()?.nativeElement.focus();
    this.appearanceOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected escapeMenus(): void {
    if (this.appearanceOpen()) this.appearanceTrigger()?.nativeElement.focus();
    if (this.mobileOpen()) this.mobileTrigger()?.nativeElement.focus();
    this.closeMenus();
  }

  protected closeMenus(): void {
    this.mobileOpen.set(false);
    this.appearanceOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  protected closeOutside(event: MouseEvent): void {
    if (event.target instanceof Node && !this.element.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }
}
