import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { SeoService } from '../services/seo.service';
import { ScrollRevealDirective } from '../shared/directives/scroll-reveal.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ScrollRevealDirective, RouterLink],
  templateUrl: './about.component.html',
  styles: []
})
export class AboutComponent implements OnInit {
  private meta = inject(Meta);
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.updateMeta(
      'About Carter Moyer, Founder of Phoenix Websites AI',
      'Computer Science graduate of UW-La Crosse (B.S., December 2026). Specialized in JavaScript, TypeScript, Java, Python, C, SQL, MongoDB, PowerShell, and spec-driven agentic development (SDAD).'
    );
    this.seo.setCanonicalUrl('https://www.carter-portfolio.fyi/about');
    
    this.meta.updateTag({ property: 'og:title', content: 'About Carter Moyer, Founder of Phoenix Websites AI' });
    this.meta.updateTag({ property: 'og:description', content: 'Background, skills, experience, and credentials of Carter Moyer, full-stack engineer and AI developer.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://www.carter-portfolio.fyi/images/og-image.jpg' });
  }

  readonly philosophy = "I believe exceptional software is created at the intersection of technical excellence and human-centered design. My approach combines rigorous engineering practices with deep empathy for user needs, resulting in solutions that are not only functionally robust but genuinely valuable to those who use them.";

  readonly bio = `Full-stack engineer with a Bachelor of Science in Computer Science from the University of Wisconsin-La Crosse (December 2026). Specialized in building high-performance web systems across JavaScript, TypeScript, Java, Python, C, SQL, MongoDB, and PowerShell, with a Microsoft Office Specialist certification (Excel, Word, PowerPoint) and high-accuracy data entry experience.

  I work in Spec-Driven Agentic Development (SDAD), a method I have practiced for 3 years: I write detailed specifications with acceptance criteria, balancing the SQRT variables of scope, quality, resources, and time, then direct AI coding agents to generate the code. My role is manager and verifier: I review, verify, test, and explain everything before it ships, so the software stays production-grade and I can account for every line in it.`;

  readonly strategies = [
    { title: 'Specification First', desc: 'Every project starts as a written spec: features and acceptance criteria defined in vivid detail, with the SQRT variables (scope, quality, resources, and time) pinned down before any code exists.' },
    { title: 'Directed AI Build', desc: 'I direct AI coding agents to generate the implementation against the spec, one verified step at a time, keeping the architecture high cohesion and loose coupling.' },
    { title: 'Review & Verification', desc: 'I review and verify everything the agents produce: reading the code, checking it against the spec and its acceptance criteria, and rejecting anything that does not hold up.' },
    { title: 'Testing & Delivery', desc: 'I test the working software, explain how it behaves, and manage deployment, so what ships is production-ready and I can stand behind every part of it.' }
  ];

  readonly strengths = [
    { category: 'Core Languages & Stack', skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'SQL', 'MongoDB', 'PowerShell', 'Full-Stack Dev'] },
    { category: 'Data & Productivity', skills: ['Data Entry', 'Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint', 'Data Verification', 'Spreadsheet Modeling'] },
    { category: 'Spec-Driven Agentic Development', skills: ['Specification Writing', 'Acceptance Criteria', 'SQRT Planning (Scope, Quality, Resources, Time)', 'AI Agent Direction', 'Code Review & Verification', 'Testing & Debugging', 'Context Grounding'] },
    { category: 'Frameworks & Web', skills: ['Angular', 'React', 'Next.js', 'Node.js', 'Express', 'Tailwind', 'RESTful APIs'] },
    { category: 'Tools & Workflows', skills: ['Software Design Principles (High Cohesion, Loose Coupling)', 'Git/GitHub', 'CI/CD', 'Vercel', 'Netlify', 'AI Coding Agents', 'Code Auditing'] }
  ];

  readonly experiences = [
    {
      role: 'Full-Stack Developer',
      company: 'Self-Directed (Remote)',
      period: 'Feb 2025 – Present',
      bullets: [
        'Architected and deployed scalable web applications utilizing React, Next.js, Node.js, and TypeScript.',
        'Built and deployed a dynamic personal portfolio website (carter-portfolio.fyi) integrating complex project showcases and contact routing.',
        'Direct AI coding agents through written specs on every build, reviewing, verifying, and testing the output before release.',
        'Managed CI/CD pipelines and deployed full-stack environments across Vercel, Netlify, and custom cloud hosting platforms.'
      ]
    },
    {
      role: 'AI Trainer',
      company: 'Outlier (Remote)',
      period: 'Nov 2025 – Present',
      bullets: [
        'Evaluate and debug complex, code-related tasks, algorithms, and AI research prompts to improve machine learning model accuracy.',
        'Optimize LLM task completion speed and consistency through rigorous testing and structured evaluation workflows.',
        'Demonstrate high-level reliability in assessing advanced technical outputs for logic, efficiency, and syntax correctness.'
      ]
    },
  ];

  readonly certifications = [
    { title: 'Data Intelligence & Entry', issuer: 'Phoenix Data Portal', icon: '📊', color: '#FF4D00', url: 'https://phoenixwebsites.ai/data' },
    { title: 'Microsoft Office Specialist', issuer: 'Excel, Word, PowerPoint', icon: '📜', color: '#10b981', url: 'https://www.credly.com/badges/836e8596-1ad6-4190-a2b1-37f9183b6602/public_url' },
    // Certification entry hidden Dec 16, 2026 because its link points at the hidden Projects page (Carter's direction); uncomment to restore.
    // { title: 'Full-Stack Developer', issuer: 'Professional Portfolio', icon: '💻', color: '#FF4D00', url: 'https://carter-portfolio.fyi/projects' }
  ];

  readonly education = [
    { degree: 'Bachelor of Science in Computer Science', school: 'University of Wisconsin-La Crosse', period: 'Sep 2023 – Dec 2026' }
  ];

  readonly references = [
    { name: 'Professor Judi Becker', role: 'College Writing Professor', desc: 'Expert in professional writing and research methodologies.' },
    { name: 'Kim Braatz', role: 'Computer Science Teacher', desc: 'Mentor in mobile app development and web programming.' },
    { name: 'Jennifer King', role: 'MOS Instructor', desc: 'Instructor for Microsoft Office Specialist certifications.' }
  ];

  getStagger(i: number): number {
    return Math.min(i * 0.12, 0.36);
  }
}
