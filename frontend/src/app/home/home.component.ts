import { ChangeDetectionStrategy, Component, OnInit, inject, afterNextRender, DestroyRef } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../services/api.service';
import { SeoService } from '../services/seo.service';
import { ScrollRevealDirective } from '../shared/directives/scroll-reveal.directive';
import { signal } from '@angular/core';
import { environment } from '../../environments/environment';
import gsap from 'gsap';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, ScrollRevealDirective, FormsModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private api        = inject(ApiService);
  private seo        = inject(SeoService);
  private meta       = inject(Meta);
  private doc        = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);
  private http       = inject(HttpClient);

  // --- AI Simulator State ---
  simulatorStep = signal(1);
  selectedGoal = signal<string | null>(null);
  isSimulating = signal(false);
  simResult = signal<string | null>(null);


  readonly goals = [
    { id: 'conversion', label: 'Boost Conversions', icon: '📈' },
    { id: 'automation', label: 'Automate Workflows', icon: '🤖' },
    { id: 'scale',      label: 'Scale Infrastructure', icon: '🚀' }
  ];

  startSimulation(goal: string) {
    this.selectedGoal.set(goal);
    this.isSimulating.set(true);
    this.simulatorStep.set(2);

    // Simulated thinking delay
    setTimeout(() => {
      this.isSimulating.set(false);
      const results: Record<string, string> = {
        conversion: "Implementation of an optimized lead capture system. Reduces noise by 70% and increases high-intent capture by 25% through data-driven forms.",
        automation: "Deployment of scalable Node.js services with secure AES-256 state persistence. Automates 15+ hours of manual data entry weekly with 99.9% accuracy.",
        scale: "Migration to a Signal-based Angular frontend with Vercel Edge caching. Achieves <1.2s LCP and handles 10x concurrent traffic spikes without latency."
      };
      this.simResult.set(results[goal]);
    }, 2000);
  }

  resetSimulator() {
    this.simulatorStep.set(1);
    this.selectedGoal.set(null);
    this.simResult.set(null);
  }


  readonly stats = [
    { value: '8',   label: 'Live Project Demos',  gradient: false },
    { value: '3',   label: 'Years of AI-Workflow Experience',  gradient: false },
    { value: 'Full-Stack', label: 'Architecture',    gradient: true  },
    { value: 'Dec 2026', label: 'B.S. Graduate',   gradient: false },
  ];

  readonly techStack = ['JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'SQL', 'MongoDB', 'PowerShell', 'Full-Stack Dev'];

  constructor() {
    afterNextRender(() => this.runHeroTimeline());
  }

  ngOnInit() {
    this.seo.updateMeta(
      'Carter Moyer, Founder of Phoenix Websites AI',
      'Carter Moyer: Full-stack engineer & AI developer, B.S. Computer Science, UW-La Crosse, December 2026. Specialized in JavaScript, TypeScript, Java, Python, C, SQL, MongoDB, PowerShell, and spec-driven agentic development (SDAD).'
    );
    this.seo.setCanonicalUrl('https://www.carter-portfolio.fyi/home');
    
    this.meta.updateTag({ property: 'og:title', content: 'Carter Moyer, Founder of Phoenix Websites AI' });
    this.meta.updateTag({ property: 'og:description', content: 'Full-stack web applications built with spec-driven agentic development. JavaScript · TypeScript · Java · Python · C · SQL · MongoDB · PowerShell.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
    this.injectJsonLd();
    this.checkConnectivity();
  }

  private injectJsonLd() {
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      'name': 'Carter Moyer Development',
      'image': 'https://www.carter-portfolio.fyi/images/og-image.jpg',
      'url': 'https://www.carter-portfolio.fyi',
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'La Crosse',
        'addressRegion': 'WI',
        'postalCode': '54601',
        'addressCountry': 'US'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 43.8138,
        'longitude': -91.2519
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '09:00',
        'closes': '18:00'
      },
      'sameAs': [
        'https://phoenixwebsites.ai',
        'https://www.youtube.com/@phoenixwebsites',
        'https://www.tiktok.com/@phoenixwebsites.ai',
        'https://www.facebook.com/61595196375218',
        'https://x.com/CarterM75',
        'https://www.linkedin.com/in/carter-moyer-66993b24a',
        'https://www.patreon.com/c/PhoenixWebsites',
        'https://www.fiverr.com/ph75nix',
        'https://ph75nix.gumroad.com',
        'https://www.producthunt.com/@ph75nix',
        'https://github.com/Carter-75'
      ],
      'knowsAbout': ['JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'SQL', 'MongoDB', 'PowerShell', 'Full-Stack Development', 'Spec-Driven Agentic Development', 'System Architecture']
    });
    this.doc.head.appendChild(script);
    this.destroyRef.onDestroy(() => script.remove());
  }

  private checkConnectivity() {
    this.api.getData<{ status: string }>('ping').subscribe();
  }

  private runHeroTimeline() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl
      .from('.hero-glow-1', { opacity: 0, scale: 0.7, duration: 2.0 }, 0)
      .from('.hero-glow-2', { opacity: 0, scale: 0.7, duration: 2.0 }, 0.30)
      .from('.hero-label',  { opacity: 0, y: 20,    duration: 0.65 }, 0.15)
      .from('.hero-h1',     { opacity: 0, y: 50,    duration: 0.90, ease: 'power4.out' }, 0.32)
      .from('.hero-sub',    { opacity: 0, y: 30,    duration: 0.70 }, 0.58)
      .from('.hero-cta',    { opacity: 0, y: 25,    duration: 0.65 }, 0.78)
      .from('.hero-visual', { opacity: 0, x: 50,    duration: 1.00, ease: 'power2.out' }, 0.50);
  }
}
