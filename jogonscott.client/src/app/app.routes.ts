import { Routes } from '@angular/router';
import { HomePage } from 'src/app/pages/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'JogOnScott | Race Timeline' },
  {
    path: 'training',
    title: 'Training | JogOnScott',
    loadComponent: () => import('src/app/pages/training/training.page').then((m) => m.TrainingPage),
  },
  {
    path: 'training/:slug',
    title: 'Training journal | JogOnScott',
    loadComponent: () =>
      import('src/app/pages/training-post/training-post.page').then((m) => m.TrainingPostPage),
  },
  {
    path: 'videos',
    title: 'Videos | JogOnScott',
    loadComponent: () => import('src/app/pages/videos/videos.page').then((m) => m.VideosPage),
  },
  {
    path: 'about',
    title: 'About | JogOnScott',
    loadComponent: () => import('src/app/pages/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: 'races/:slug',
    title: 'Race story | JogOnScott',
    loadComponent: () =>
      import('src/app/pages/race-story/race-story.page').then((m) => m.RaceStoryPage),
  },
  {
    path: 'faq',
    title: 'FAQ & help | JogOnScott',
    data: { info: 'faq' },
    loadComponent: () =>
      import('src/app/pages/site-info/site-info.page').then((m) => m.SiteInfoPage),
  },
  {
    path: 'privacy',
    title: 'Privacy notice | JogOnScott',
    data: { info: 'privacy' },
    loadComponent: () =>
      import('src/app/pages/site-info/site-info.page').then((m) => m.SiteInfoPage),
  },
  {
    path: 'terms',
    title: 'Terms of use | JogOnScott',
    data: { info: 'terms' },
    loadComponent: () =>
      import('src/app/pages/site-info/site-info.page').then((m) => m.SiteInfoPage),
  },
  {
    path: 'attributions',
    title: 'Attributions | JogOnScott',
    data: { info: 'attributions' },
    loadComponent: () =>
      import('src/app/pages/site-info/site-info.page').then((m) => m.SiteInfoPage),
  },
  {
    path: '**',
    title: 'Page unavailable | JogOnScott',
    data: { info: 'missing' },
    loadComponent: () =>
      import('src/app/pages/site-info/site-info.page').then((m) => m.SiteInfoPage),
  },
];
