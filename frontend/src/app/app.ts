import {
  Component, ChangeDetectionStrategy, inject, signal
} from '@angular/core';
import {
  RouterOutlet, RouterLink, Router, NavigationEnd
} from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  trigger, transition, style, animate, query
} from '@angular/animations';
import { ChatbotComponent }   from './chatbot/chatbot.component';
import { NavbarComponent }    from './shared/navbar/navbar.component';
import { ParticlesComponent } from './shared/particles/particles.component';
import { ConnectPanelComponent } from './shared/connect-panel/connect-panel.component';

const routeFade = trigger('routeFade', [
  transition('* => *', [
    query(':leave', [
      animate('150ms ease-in', style({ opacity: 0 }))
    ], { optional: true }),
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(14px)' }),
      animate('360ms cubic-bezier(0.33, 1, 0.68, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
    ], { optional: true })
  ])
]);

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, ChatbotComponent, NavbarComponent, ParticlesComponent, ConnectPanelComponent],
  animations: [routeFade],
  template: `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <app-particles></app-particles>
    <app-navbar></app-navbar>

    <main id="main-content" tabindex="-1" class="min-h-screen pt-24 md:pt-32 pb-28 relative z-10">
      <div [@routeFade]="routeKey()">
        <router-outlet></router-outlet>
      </div>
    </main>

    <footer class="px-3 sm:px-6 pb-3 sm:pb-4 pt-6 relative z-10">
      <div class="glass-panel max-w-7xl mx-auto px-8 sm:px-12 py-10">
        <div class="flex flex-col md:flex-row flex-wrap justify-between items-start gap-10 md:gap-12">
          <div class="flex flex-col gap-5 max-w-sm">
            <div class="flex items-center gap-3">
              <span class="flex items-center justify-center w-10 h-10 rounded-full bg-[#FF4D00]/15 border border-[#FF4D00]/30 shrink-0">
                <img src="assets/phoenix-hero.webp" alt="" aria-hidden="true" class="w-7 h-7 object-contain rounded-full">
              </span>
              <div class="flex flex-col">
                <span class="text-lg font-black tracking-tight text-white leading-none">Carter <span class="text-fire-600">Moyer</span></span>
                <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mt-1.5">Founder, Phoenix Websites AI</span>
              </div>
            </div>
            <p class="text-zinc-400 text-sm font-medium leading-relaxed">
              Architecting high-performance applications with a relentless focus on technical excellence.
            </p>
            <div>
              <app-connect-panel />
            </div>
          </div>

          <div class="flex flex-wrap gap-10 md:gap-16 leading-loose">
            <div class="flex flex-col gap-4">
              <span class="text-white font-black uppercase tracking-label fluid-tiny mb-2">Navigation</span>
              <nav class="flex flex-col gap-2" aria-label="Footer navigation">
                <a routerLink="/home"     class="nav-link w-fit px-4 text-label-sm">Home</a>
                <a routerLink="/about"    class="nav-link w-fit px-4 text-label-sm">About</a>
                <!-- Projects link hidden Dec 16, 2026 (Projects page hidden at Carter's direction); uncomment to restore.
                <a routerLink="/projects" class="nav-link w-fit px-4 text-label-sm">Projects</a> -->
                <a routerLink="/resume"   class="nav-link w-fit px-4 text-label-sm">Resume</a>
                <a routerLink="/contact"  class="nav-link w-fit px-4 text-label-sm">Contact</a>
              </nav>
            </div>
            <div class="flex flex-col gap-4">
              <span class="text-white font-black uppercase tracking-label fluid-tiny mb-2">Phoenix Websites AI</span>
              <nav class="flex flex-col gap-2" aria-label="Phoenix Websites AI links">
                <a href="https://phoenixwebsites.ai" target="_blank" rel="noopener noreferrer" class="nav-link w-fit px-4 text-label-sm">Business Home</a>
                <a href="https://phoenixwebsites.ai/services" target="_blank" rel="noopener noreferrer" class="nav-link w-fit px-4 text-label-sm">Services</a>
                <a href="https://audit.phoenixwebsites.ai" target="_blank" rel="noopener noreferrer" class="nav-link w-fit px-4 text-label-sm">Free Website Audit</a>
                <a href="https://phoenixwebsites.ai/phoenix-fall" target="_blank" rel="noopener noreferrer" class="nav-link w-fit px-4 text-label-sm">Phoenix Fall</a>
              </nav>
            </div>
          </div>
        </div>

        <div class="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="fluid-tiny font-black text-zinc-500 uppercase tracking-label-lg">© 2026 Carter Moyer</p>
          <p class="fluid-tiny font-black text-zinc-500 uppercase tracking-label-lg">Based in Wisconsin, USA</p>
        </div>
      </div>
    </footer>

    @defer (on idle) {
      <app-chatbot />
    }
  `
})
export class App {
  private router = inject(Router);
  readonly routeKey = signal(0);

  constructor() {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(() => this.routeKey.update(n => n + 1));
  }
}
