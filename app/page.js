"use client";

import { useEffect, useState } from "react";

const projects = [
  { name: "Teama AI", description: "An AI-powered productivity workspace that brings Slack, Google Workspace, Jira, and Asana into one experience. The project focuses on the frontend architecture and API-driven workflows that connect those services, including mapping complex data payloads into a consistent interface and supporting work that spans multiple platforms.", stack: ["React", "TypeScript", "Third-party APIs"], source: "https://github.com/wafiyu227/productivity-saas" },
  { name: "Smart Market", description: "A responsive peer-to-peer marketplace built to help local businesses and buyers discover and manage listings. It supports account sign-in, listing data and image storage, and the core browsing experience, with client-side validation, search, and filtering to make it easier for buyers to find relevant products.", stack: ["React", "Supabase", "PostgreSQL"], source: "https://github.com/wafiyu227/Smart-Market" },
  { name: "OpsWatch", description: "A Python command-line utility for checking whether services and URLs are healthy and measuring their HTTP response times. It provides an interactive menu, captures basic system information, stores health-check results in local logs, and reports errors clearly so users can understand when a check fails.", stack: ["Python", "Command-line interface", "HTTP monitoring"], source: "https://github.com/wafiyu227/OpsWatch" },
];

const certifications = [
  { name: "Responsive Web Design Certificate", issuer: "freeCodeCamp", href: "https://www.freecodecamp.org/certification/ibrahimwafiyudeen/responsive-web-design" },
  { name: "JavaScript Certificate", issuer: "freeCodeCamp", href: "https://www.freecodecamp.org/certification/ibrahimwafiyudeen/javascript-v9" },
  { name: "Python Basics", issuer: "freeCodeCamp", href: "https://www.freecodecamp.org/ibrahimwafiyudeen" },
  { name: "AWS Identity and Access Management Basics", issuer: "AWS Skill Builder", href: "https://skillbuilder.aws/learn/JUU8UTHZAC/aws-identity-and-access-management--architecture-and-terminology/GZNZAF17KZ" },
];

const courses = [
  { name: "Harvard CS50x: Introduction to Computer Science", details: "edX · Nov 2024–Jan 2025" },
  { name: "Linux Basics and System Startup", details: "The Linux Foundation · Aug 2026–Present" },
];

const skillGroups = [
  ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  ["Backend", "Node.js", "Express", "Python", "REST APIs"],
  ["Data & tools", "Supabase", "PostgreSQL", "MongoDB", "Git", "Vercel"],
];

export default function Home() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light") setLight(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", light ? "light" : "dark");
  }, [light]);

  return (
    <main id="top">
      <header className="topbar wrap">
        <a className="wordmark" href="#top">ibrahim<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-kicker">Hello, I&apos;m</p>
        <h1 id="hero-title">Ibrahim<br /><span>Wafiyudeen</span></h1>
        <p className="hero-role">FULL STACK DEVELOPER</p>
        <p className="hero-intro">I build useful web experiences, from thoughtful interfaces to the systems behind them.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">View projects <span>↓</span></a><a className="button button-quiet" href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="View or download my CV">View CV</a></div>
      </section>

      <section className="content-section wrap" id="about">
        <p className="section-label">ABOUT</p><h2>Background</h2>
        <div className="about-grid"><p className="about-copy">I&apos;m a full stack developer with experience building responsive websites and API driven applications. I&apos;m currently studying Natural Resources Management at UDS while growing through hands on projects and continuous learning.</p><div className="about-facts"><p className="section-label">EDUCATION</p><strong>BSc, Natural Resources Management</strong><span>University for Development Studies · 2026—2030</span><p className="section-label cert-label">CERTIFICATIONS</p><ul className="credential-list">{certifications.map((certification) => <li key={certification.name}><a href={certification.href} target="_blank" rel="noreferrer">{certification.name}</a><span>{certification.issuer}</span></li>)}</ul><p className="section-label courses-label">COURSES</p><ul className="credential-list course-list">{courses.map((course) => <li key={course.name}><strong>{course.name}</strong><span>{course.details}</span></li>)}</ul></div></div>
      </section>

      <section className="content-section work-section" id="work"><div className="wrap"><p className="section-label">WORK</p><h2>Selected projects</h2><div className="project-list">{projects.map((project) => <a className="project-card" key={project.name} href={project.source} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub (opens in a new tab)`}><div className="project-copy"><h3>{project.name}<span aria-hidden="true"> ↗</span></h3><p>{project.description}</p></div><ul className="project-stack" aria-label={`${project.name} technology stack`}>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul></a>)}</div></div></section>

      <section className="content-section wrap" id="experience"><p className="section-label">EXPERIENCE</p><h2>Where I&apos;ve worked</h2><div className="experience-list">
        <article>
          <div className="experience-heading"><div><h3>Unit Foundation</h3><p>Frontend Developer Intern · Remote, Accra, Ghana</p></div><time>Sep 2026 — Present</time></div>
          <ul>
            <li>Support the Technical &amp; Operations team with planning and preparation for upcoming frontend projects.</li>
            <li>Coordinate with stakeholders, track tasks, and maintain project documentation to keep work and next steps visible to the team.</li>
          </ul>
          <p className="experience-outcome">This work helps the team stay aligned and organized as frontend initiatives move toward implementation.</p>
        </article>
        <article>
          <div className="experience-heading"><div><h3>DeeTek</h3><p>Web Developer Intern · Tamale, Ghana</p></div><time>Jun 2026 — Nov 2026</time></div>
          <ul>
            <li>Develop and maintain WordPress websites for small and medium-sized businesses in Ghana and beyond.</li>
            <li>Build clean, modular React and TypeScript components as part of an Agile engineering team.</li>
            <li>Implement client website layouts and administrative interfaces to internal design specifications.</li>
            <li>Maintain and refactor repository views in collaboration with senior leads.</li>
          </ul>
          <p className="experience-outcome">Contribute to the delivery and ongoing maintenance of client websites and interfaces while keeping the codebase easier to work with.</p>
        </article>
      </div></section>

      <section className="content-section skills-section" id="skills"><div className="wrap"><p className="section-label">SKILLS</p><h2>Technologies</h2><div className="skill-groups">{skillGroups.map(([group, ...items]) => <div className="skill-row" key={group}><span>{group}</span><p>{items.join("   ·   ")}</p></div>)}</div></div></section>

      <section className="content-section contact-section wrap" id="contact"><p className="section-label">CONTACT</p><h2>Let&apos;s work<br /><span>together.</span></h2><a className="email-link" href="mailto:ibrahimwafiyudeen@gmail.com">ibrahimwafiyudeen@gmail.com ↗</a><div className="contact-social"><a href="https://github.com/wafiyu227" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/ibrahim-wafiyudeen" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></section>

      <footer className="footer wrap"><span>© {new Date().getFullYear()} Ibrahim Wafiyudeen</span><div className="footer-social"><a href="https://github.com/wafiyu227" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.6 5.23-5.09 5.51.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></a><a href="https://www.linkedin.com/in/ibrahim-wafiyudeen" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.23a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21V18h-2.67V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.69 0 3.19 1.77 3.19 4.07Z"/></svg></a></div><a href="#top">Back to top ↑</a></footer>

      <button className="theme-toggle" type="button" onClick={() => setLight((value) => !value)} aria-label={`Switch to ${light ? "dark" : "light"} mode`} title={`Switch to ${light ? "dark" : "light"} mode`}><span aria-hidden="true">{light ? "☾" : "☼"}</span></button>
    </main>
  );
}
