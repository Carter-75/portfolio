import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    title: 'Carter Moyer | Full-Stack Engineer & AI Architect'
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.component').then(m => m.AboutComponent),
    title: 'About | Carter Moyer'
  },
  // Projects page hidden on Dec 16, 2026 at Carter's direction. The route is
  // commented out, not deleted, so the page can be restored by uncommenting.
  // {
  //   path: 'projects',
  //   loadComponent: () => import('./projects/projects.component').then(m => m.ProjectsComponent),
  //   title: 'Projects | Carter Moyer'
  // },
  {
    path: 'resume',
    loadComponent: () => import('./resume/resume.component').then(m => m.ResumeComponent),
    title: 'Resume - Carter Moyer'
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact | Carter Moyer'
  },
  { path: '**', redirectTo: 'home' }
];
