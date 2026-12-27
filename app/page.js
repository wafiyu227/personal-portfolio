"use client";

import { useEffect, useState } from "react";

const projects = [
  { name: "Teama AI", description: "An AI powered workspace connecting Slack, Google Workspace, Jira, and Asana.", stack: "React · TypeScript · APIs", link: "https://teamaai.xyz", source: "https://github.com/wafiyu227/productivity-saas" },
  { name: "Smart Market", description: "A peer to peer marketplace for local businesses and buyers.", stack: "React · Supabase · PostgreSQL", link: "https://smart-market-gamma.vercel.app/", source: "https://github.com/wafiyu227/Smart-Market" },
  { name: "OpsWatch", description: "A Python CLI for service health checks and response time monitoring.", stack: "Python · CLI", source: "https://github.com/wafiyu227/OpsWatch" },
];

const skillGroups = [
  ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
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
        <div className="hero-actions"><a className="button button-primary" href="#work">View projects <span>↓</span></a><a className="button button-quiet" href="mailto:ibrahimwafiyudeen@gmail.com">Contact me</a></div>
        <div className="hero-social"><a href="https://github.com/wafiyu227" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><span /> <a href="https://www.linkedin.com/in/ibrahim-wafiyudeen" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a></div>
      </section>

      <section className="content-section wrap" id="about">
        <p className="section-label">ABOUT</p><h2>Background</h2>
        <div className="about-grid"><p className="about-copy">I&apos;m a full stack developer with experience building responsive websites and API driven applications. I&apos;m currently studying Natural Resources Management at UDS while growing through hands on projects and continuous learning.</p><div className="about-facts"><p className="section-label">EDUCATION</p><strong>BSc, Natural Resources Management</strong><span>University for Development Studies · 2026—2030</span><p className="section-label cert-label">CERTIFICATIONS</p><span>freeCodeCamp · AWS Skill Builder</span></div></div>
      </section>

      <section className="content-section work-section" id="work"><div className="wrap"><p className="section-label">WORK</p><h2>Selected projects</h2><div className="project-list">{projects.map((project) => <article className="project-card" key={project.name}><div><h3>{project.name}<a href={project.link || project.source} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}> ↗</a></h3><p>{project.description}</p><small>{project.stack}</small></div><div className="project-links">{project.link && <a href={project.link} target="_blank" rel="noreferrer">Live ↗</a>}<a href={project.source} target="_blank" rel="noreferrer">GitHub ↗</a></div></article>)}</div></div></section>

      <section className="content-section wrap" id="experience"><p className="section-label">EXPERIENCE</p><h2>Where I&apos;ve worked</h2><div className="experience-list"><article><div><h3>Unit Foundation</h3><p>Frontend Developer Intern · Remote</p></div><time>Sep 2026 — Present</time></article><article><div><h3>DeeTek</h3><p>Web Developer Intern · Tamale, Ghana</p></div><time>Jun 2026 — Nov 2026</time></article></div></section>

      <section className="content-section skills-section" id="skills"><div className="wrap"><p className="section-label">SKILLS</p><h2>Technologies</h2><div className="skill-groups">{skillGroups.map(([group, ...items]) => <div className="skill-row" key={group}><span>{group}</span><p>{items.join("   ·   ")}</p></div>)}</div></div></section>

      <section className="content-section contact-section wrap" id="contact"><p className="section-label">CONTACT</p><h2>Let&apos;s work<br /><span>together.</span></h2><a className="email-link" href="mailto:ibrahimwafiyudeen@gmail.com">ibrahimwafiyudeen@gmail.com ↗</a><div className="contact-social"><a href="https://github.com/wafiyu227" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/ibrahim-wafiyudeen" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></section>

      <footer className="footer wrap"><span>© {new Date().getFullYear()} Ibrahim Wafiyudeen</span><a href="#top">Back to top ↑</a></footer>

      <button className="theme-toggle" type="button" onClick={() => setLight((value) => !value)} aria-label={`Switch to ${light ? "dark" : "light"} mode`} title={`Switch to ${light ? "dark" : "light"} mode`}><span aria-hidden="true">{light ? "☾" : "☼"}</span></button>
    </main>
  );
}
