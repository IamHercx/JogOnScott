import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

const pages = {
  faq: {
    title: 'FAQ & help',
    sections: [
      {
        heading: 'What is JogOnScott?',
        text: "Scott Reid's personal running journal, race timeline and videos.",
      },
      {
        heading: 'What do the displayed race times mean?',
        text: 'Strava activity times come from the recorded activities. Verified official finish times are shown separately, and a DNF has no finish time.',
      },
      {
        heading: 'How can I change the appearance?',
        text: 'Choose System, Light or Dark from the menu or footer. Your preference is saved on your device.',
      },
      {
        heading: 'Why might a video not play?',
        text: 'TikTok controls embedded playback. Use the Watch on TikTok link when the player is unavailable.',
      },
    ],
  },
  privacy: {
    title: 'Privacy notice',
    sections: [
      {
        heading: 'Preview information',
        text: 'This is the local development version of JogOnScott. A complete privacy notice will be reviewed before public launch.',
      },
      {
        heading: 'Local preferences',
        text: 'The site stores appearance and external-media preferences in your browser. You can change these using the footer controls.',
      },
      {
        heading: 'External videos and links',
        text: 'TikTok videos load after you choose to play them. External services have their own privacy notices and may use cookies.',
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    sections: [
      {
        heading: 'Preview information',
        text: 'The full terms of use will be reviewed before public launch. Race information is a personal archive and recorded activity times are identified where available.',
      },
      {
        heading: 'Third-party content',
        text: 'Race activity records and videos link to the original services. Their respective terms apply to the content hosted there.',
      },
    ],
  },
  attributions: {
    title: 'Attributions',
    sections: [
      {
        heading: 'Race archive',
        text: "The starter archive is based on Scott Reid's supplied Strava activity data and the JogOnScott design handoff. Each available activity record is linked from its race story.",
      },
      {
        heading: 'Photography and artwork',
        text: 'The hero and poster images are AI-generated editorial illustrations created for this website preview. They are illustrative of the locations and running themes. The runner mark was adapted from the supplied JogOnScott logo concept.',
      },
      {
        heading: 'Typography',
        text: 'Barlow Condensed by Jeremy Tribby, licensed under the SIL Open Font License. The font files and license are hosted locally.',
      },
      {
        heading: 'Videos and race date',
        text: 'Selected videos are linked to their original JogOnScott TikTok posts. The Berlin Marathon date is sourced from the event organiser.',
      },
    ],
  },
  missing: {
    title: 'Page unavailable',
    sections: [
      {
        heading: 'Explore JogOnScott',
        text: 'This page is not available. Return to the race timeline to find more stories.',
      },
    ],
  },
};

@Component({
  standalone: true,
  selector: 'app-site-info',
  imports: [RouterLink],
  templateUrl: './site-info.page.html',
  styleUrl: './site-info.page.scss',
})
export class SiteInfoPage {
  private readonly route = inject(ActivatedRoute);
  private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  protected readonly page = computed(
    () => pages[this.data()['info'] as keyof typeof pages] ?? pages.missing,
  );
  protected readonly attributions = computed(() => this.data()['info'] === 'attributions');
}
