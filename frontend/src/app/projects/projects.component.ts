import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../shared/directives/scroll-reveal.directive';
import { LightTrackDirective, TiltCardDirective } from '../shared/directives/motion.directives';
import { PreviewScaleDirective } from './preview-scale.directive';

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  repo?: string;
  requirements?: string[];
  engineeringValue?: string[];
  challenge?: { problem: string; solution: string; };
}

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, ScrollRevealDirective, LightTrackDirective, TiltCardDirective, PreviewScaleDirective],
  templateUrl: './projects.component.html',
  styles: []
})
export class ProjectsComponent implements OnInit {
  private meta = inject(Meta);
  private sanitizer = inject(DomSanitizer);

  ngOnInit() {
    this.meta.updateTag({ name: 'description', content: 'Portfolio of full-stack and AI projects by Carter Moyer, including live React, Angular, Next.js, and Node.js applications deployed on Vercel.' });
    this.meta.updateTag({ property: 'og:title', content: 'Projects | Carter Moyer' });
    this.meta.updateTag({ property: 'og:description', content: 'Live projects spanning AI automation, hospitality management, recipe apps, and financial analytics.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
  }

  private loadedPreviews = new Set<string>();

  isLoaded(title: string): boolean {
    return this.loadedPreviews.has(title);
  }

  markLoaded(title: string): void {
    this.loadedPreviews.add(title);
  }

  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  getStagger(i: number): number {
    return Math.min(i * 0.08, 0.28);
  }

  readonly projects: Project[] = [
    {
      title: "Dream Chat",
      description: "Public AI chat website that interprets dreams and answers questions on lucid dreaming, sleep paralysis, the Gateway Process, and Mall World, grounded in a labeled knowledge base.",
      tech: ["Angular 21", "Express", "Node.js", "OpenAI", "Tailwind CSS", "Vercel"],
      link: "https://dreamchat.fyi/",
      requirements: [
        "Answers grounded, never invented: every answer draws on the labeled knowledge base, with sources kept separate by type, so folklore is never passed off as research",
        "Open to anyone instantly: public, no login, no sign up, free",
        "AI cost capped by design: rate limits of 10 requests per minute and 50 per day per IP, 500 per day global"
      ],
      engineeringValue: [
        "Built a retrieval layer over a labeled dream knowledge base so answers stay grounded in documented research, firsthand accounts, and traditions, kept separate by source type",
        "Designed a public, no-login chat experience with per-IP and global rate limits (10 per minute, 50 per day per IP, 500 per day global) to control AI costs",
        "Shipped as an installable PWA on Vercel with an Angular 21 frontend and an Express API, with iframe headers set for portfolio embedding",
        "Integrated OpenAI chat completions (gpt-5-nano) with retry handling for reliable, complete answers"
      ],
      challenge: {
        problem: "Answering open-ended dream questions without inventing facts or mixing folklore in with research.",
        solution: "Grounded the model in a chunked, source-labeled corpus with keyword retrieval, so each answer draws on labeled sources instead of free generation."
      }
    },
    {
      title: "Hospitality OS",
      description: "Personal project: a hotel search and reviews site built solo for a web development class. Browse, search, and filter hotels, compare prices and ratings, save favorites, and read and write reviews. There is no reservation or payment flow; it is a planning and reviews app.",
      tech: ["Node.js", "Express", "Angular", "MongoDB"],
      link: "https://hotel-planner-black.vercel.app/",
      requirements: [
        "No silent overwrites: simultaneous edits to the same hotel or review cannot clobber each other",
        "Search works on any fresh database: text indexes are ensured at startup, not by hand",
        "Access is role-based: authentication and RBAC gate account and admin functions"
      ],
      engineeringValue: [
        "Built the backend on Express and Mongoose, with the text search index ensured at startup so location search works on any database",
        "Implemented optimistic locking and atomic updates, so simultaneous changes cannot silently overwrite each other",
        "Designed secure authentication and role-based access control (RBAC) for accounts and admin moderation"
      ],
      challenge: {
        problem: "Keeping hotel and review data consistent when several people change it at the same time.",
        solution: "Implemented optimistic locking and atomic database updates, so simultaneous changes cannot silently overwrite each other."
      }
    },
    {
      title: "Visual Identity Infrastructure",
      description: "Personal design project: a branding and iconography system built with grid-based vector construction, exported in multiple formats for web and print.",
      tech: ["Adobe Illustrator", "Vector Engineering", "Brand Systems"],
      link: "#",
      requirements: [
        "Every mark is grid-built with precise Bezier construction, scaling from favicon to print without distortion",
        "One identity system, many formats: the same assets export cleanly for web and print",
        "Construction is non-destructive, so any element can be revised without rebuilding the mark"
      ],
      engineeringValue: [
        "Mastery of Pen tool and Bezier curve manipulation for precise vector construction",
        "Designed scalable identity systems and multi-layered icon sets for web and print use",
        "Expertise in color theory application and typography selection for branding"
      ],
      challenge: {
        problem: "Translating abstract concepts into clean, scalable vector assets.",
        solution: "Implementation of grid-based design and non-destructive layering techniques."
      }
    },
    {
      title: "Digital Imaging & Asset Optimization",
      description: "Personal project: advanced photo compositing and high-end asset retouching, built around non-destructive, print-ready workflows.",
      tech: ["Adobe Photoshop", "Digital Compositing", "Asset Pipelines"],
      link: "#",
      requirements: [
        "Fully non-destructive: originals untouched, every edit reversible",
        "Print-ready at full resolution: large PSB assets stay editable and performant",
        "Fidelity holds end to end, from capture to print"
      ],
      engineeringValue: [
        "Advanced proficiency in non-destructive editing workflows and smart objects",
        "Complex masking, frequency separation, and color grading for high-end photography",
        "Designing large-scale (PSB) assets with optimized layer management for high resolution"
      ],
      challenge: {
        problem: "Managing massive file sizes (PSB) while maintaining high-performance editing and fidelity.",
        solution: "Optimized layer structure and efficient use of linked smart objects."
      }
    },
    {
      title: "The God Diet",
      description: "Personal project: the website for my fixed personal diet, built around one weekly ingredient pool and 21 meals that drain that pool exactly, with the pool's 10 ingredients and the passing source for each one.",
      tech: ["React 18", "Vite 5", "Tailwind CSS 3", "React Router 6"],
      link: "https://thegoddiet.vercel.app/",
      requirements: [
        "One weekly pool, zero remainder: the 21 meals together consume the pool exactly, verified by script",
        "Nothing on the site that is not the diet: only the pool's 10 ingredients, each with its passing source",
        "Zero infrastructure: no backend, no accounts, no analytics, no ads"
      ],
      engineeringValue: [
        "Built the whole site around one fixed weekly pool in ounces: 80 oz beef organ blend, 74 oz egg, 21 oz sardines, 10 oz cheese, banana, kiwi, avocado, 4 oz tallow, Celtic sea salt, and water",
        "Designed 21 meals (7 days of breakfast, lunch, and dinner) whose per-meal ounce amounts are verified by script to drain the weekly pool exactly",
        "Listed the pool's 10 ingredients with the passing source for each one, and nothing else: the old allowlist pages and Ask AI route were deleted",
        "Shipped with no backend, no accounts, no analytics, and no ads"
      ],
      challenge: {
        problem: "Turning one fixed set of weekly ingredients into 21 different meals with nothing left over and nothing missing.",
        solution: "Modeled the diet as a single weekly pool in ounces and derived every meal's amounts from it, so the 21 meals together consume the pool exactly and the loop repeats each week."
      }
    },
    {
      title: "Fabric Mod Client Detector",
      description: "Personal project: a web app that classifies Minecraft Fabric mod .jar files as CLIENT, SERVER, BOTH, or UNKNOWN so players can strip client-only mods before moving a world to a dedicated server. Re-implements my find-client-mods.ps1 script.",
      tech: ["Next.js 14", "TypeScript", "React 18", "Bulma", "Matter.js", "Anime.js"],
      link: "https://ai-mod-client-finder.vercel.app/",
      requirements: [
        "Every jar gets a verdict: CLIENT, SERVER, BOTH, or an honest UNKNOWN, never a guess dressed up as an answer",
        "Works with no key and no AI: Modrinth data decides whenever it is decisive, and AI is only an optional fallback",
        "The server stores nothing: one stateless classify call per jar, with scan state kept in the visitor's browser"
      ],
      engineeringValue: [
        "Used Modrinth API client_side and server_side data as the primary classifier, with no AI or key needed when it is decisive",
        "Added an optional OpenAI fallback that uses the visitor's key, then a server env key, then reports an honest UNKNOWN",
        "Kept the server stateless with a single POST /api/classify endpoint that classifies one jar per request",
        "Persisted the mod list and every verdict in browser localStorage so scans resume after a refresh"
      ],
      challenge: {
        problem: "Turning a local PowerShell script into a web app that runs on serverless hosting without browser automation.",
        solution: "Dropped Playwright for Modrinth data plus plain HTTP lookups, and moved scan state into the browser so the server stores nothing."
      }
    },
    {
      title: "Technical Education Engine",
      description: "Personal project: an interactive coding-practice platform delivering tiered programming challenges with automated, real-time logic evaluation.",
      tech: ["Angular 21", "TypeScript", "AI API", "JSON Schema", "Tailwind CSS"],
      link: "https://code-practice-nu.vercel.app/",
      requirements: [
        "Practice does not repeat itself: challenges come from tiered JSON skill trees with contextual anchoring, not a fixed question bank",
        "Feedback is immediate: submitted code is checked against expected results across four evaluation modalities",
        "Progress persists: learner state is kept between sessions"
      ],
      engineeringValue: [
        "Developed dynamic curriculum engine utilizing tiered JSON-based skill trees",
        "Integrated advanced logic assessment across four evaluation modalities",
        "Built high-performance Angular UI with responsive state persistence",
        "Engineered custom validation layers that check code output against expected results"
      ],
      challenge: {
        problem: "Transforming static data into diverse, non-repetitive training tasks.",
        solution: "Engineered sophisticated data generation pipeline with contextual anchoring."
      }
    },
    {
      title: "Phoenix Mail: Outreach Infrastructure",
      description: "Built for my own business: Phoenix Mail, the campaign management and inbox system behind Phoenix Websites AI outreach, with AES-256 encrypted credential storage and automated mailbox sync.",
      tech: ["Next.js 15", "Node.js", "MongoDB", "Vercel Functions", "AES-256 Encryption"],
      link: "https://cold-emailing-website.vercel.app/",
      requirements: [
        "Both business inboxes stay current automatically: two Zoho mailboxes sync every 15 minutes, with threading and attachment mirroring",
        "Credentials are never stored in plain text: AES-256-GCM encryption at rest",
        "Serverless without choking the database: MongoDB connection pooling tuned for Vercel Functions"
      ],
      engineeringValue: [
        "Designed brand-agnostic infrastructure with dynamic port discovery and secure config",
        "Implemented transparent AES-256-GCM encryption for sensitive user credentials",
        "Optimized MongoDB connection pooling for Vercel Serverless Functions",
        "Built real-time tracking analytics with automated campaign scheduling"
      ],
      challenge: {
        problem: "Managing sensitive outreach credentials across insecure environments.",
        solution: "Implemented robust encryption layer with soft-failure fallbacks and optimized sync scripts."
      }
    },
    {
      title: "Financial Simulation Engine",
      description: "Personal project: a lottery winnings planner that tracks lump sum and annuity scenarios side by side, with tax modeling and sustainable withdrawal math, all running client-side.",
      tech: ["Next.js 14", "TypeScript", "Bulma"],
      link: "https://lottery-three.vercel.app/",
      requirements: [
        "Both payout paths, side by side: lump sum and annuity simulated year by year, always comparable",
        "Taxes and inflation are in the math, not bolted on: 2024 federal brackets, capital gains, and inflation across decades",
        "Private by architecture: everything runs client-side, and no data reaches a server"
      ],
      engineeringValue: [
        "Tracked lump sum and annuity as two alternative scenarios updated with interest, annuity payments, and spending",
        "Modeled taxes across 2024 federal brackets plus capital gains and inflation",
        "Calculated sustainable withdrawal limits that still reach a legacy goal",
        "Persisted plans in localStorage with CSV and JSON export plus JSON import"
      ],
      challenge: {
        problem: "Modeling investment growth, taxes, and spending over decades for two payout options.",
        solution: "Built a client-side calculation engine with year-by-year simulation factoring in inflation, with no data sent to a server."
      }
    },
    {
      title: "Reactive Gameplay Database",
      description: "Personal project: a companion app for the Doomlings card game that tracks a live game, including players, age deck, dominants, trinkets, and Meaning of Life scoring, with card search by name or effect.",
      tech: ["Next.js 15", "React 18", "TypeScript", "Tailwind CSS", "Custom CSS"],
      link: "https://doomlings.vercel.app/",
      requirements: [
        "Usable at the table, mid-game: card search and game tracking stay instant because all card data loads locally",
        "A game survives interruption: state persists, with named save slots",
        "The whole game is in the data: deck building across normal ages, merchant ages, and catastrophes, with live Meaning of Life scoring"
      ],
      engineeringValue: [
        "Built card search by name or effect across card data loaded from JSON",
        "Engineered responsive mobile-first design optimized for use at the table",
        "Implemented game state persistence plus named save slots",
        "Built an age deck builder mixing normal ages, merchant ages, and catastrophes"
      ],
      challenge: {
        problem: "Keeping card lookups and game tracking quick during an active game.",
        solution: "Loaded all card data as JSON at runtime and kept game state local so lookups never wait on a server."
      }
    }
  ];
}
