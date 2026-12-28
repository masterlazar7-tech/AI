import { useState } from "react";
import Reveal, { SectionHead } from "./Reveal";
import {
  profile, tools, experience,
  services, testimonials,
} from "../data";

export function About() {
  return (
    <section className="section container" id="about">
      <SectionHead eyebrow="01 — About me" title="A little about me" />
      <div className="bento">
        <Reveal className="card card--photo">
          <img className="photo" src={profile.photo} alt={profile.name} />
          <div>
            <h3>{profile.name}</h3>
            <p className="muted small">{profile.role} · {profile.location}</p>
          </div>
        </Reveal>
        <Reveal className="card card--bio">
          <h3>I turn complex problems into elegant, intelligent software.</h3>
          <p className="muted">
            For over {profile.years} years I've built web applications for startups and enterprises,
            working across the whole stack, from pixel-perfect React interfaces to robust APIs, databases
            and cloud infrastructure. More recently I've focused on AI engineering: LLM-powered apps,
            autonomous agents, RAG systems and machine learning pipelines that solve real business
            problems.
          </p>
          <a href="#contact" className="link">Get in touch →</a>
        </Reveal>
        <Reveal className="card card--accent">
          <span className="big">{profile.years}+</span>
          <p>Years building full-stack & AI products</p>
        </Reveal>
        <Reveal className="card card--tools">
          <p className="muted small">Tech stack</p>
          <ul className="tags">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionHead eyebrow="02 — Experience" title={`${profile.years}+ years of building`} />
      <ol className="xp">
        {experience.map((e) => (
          <Reveal as="li" key={e.period} className="xp__item">
            <div className="xp__when">
              <span className="xp__period">{e.period}</span>
              <span className="xp__company">{e.company}</span>
              <span className="muted small">{e.location}</span>
            </div>
            <div className="xp__body">
              <h3>{e.title}</h3>
              <p className="muted">{e.summary}</p>
              <ul className="xp__list">
                {e.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <ul className="tags">{e.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section container" id="services">
      <SectionHead eyebrow="03 — Services" title="How I can help" />
      <div className="services">
        {services.map((s, i) => (
          <Reveal key={s.title} className={`service ${open === i ? "is-open" : ""}`}>
            <button className="service__head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <span className="plus">+</span>
            </button>
            <div className="service__body"><p>{s.text}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="section container" id="testimonials">
      <SectionHead eyebrow="04 — Testimonials" title="What clients say" />
      <div className="quotes">
        {testimonials.map((t) => (
          <Reveal as="figure" key={t.name} className="quote">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <span className="mini-avatar">{t.initials}</span>
              <div><strong>{t.name}</strong><em>{t.role}</em></div>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    // Front-end only: connect to Formspree, EmailJS, or your own API to receive messages.
    setSent(true);
    e.target.reset();
  };
  return (
    <section className="section container" id="contact">
      <Reveal className="contact">
        <span className="eyebrow">Contact</span>
        <h2 className="contact__title">Have a project in mind?<br /><span className="accent">Let's build it together.</span></h2>
        <form className="contact__form" onSubmit={onSubmit}>
          <input type="text" name="name" placeholder="Your name" required />
          <input type="email" name="email" placeholder="Your email" required />
          <textarea name="message" rows="4" placeholder="Tell me about your project" required />
          <button type="submit" className="btn">Send message <span className="arrow">↗</span></button>
          <p className="form-note" role="status">{sent && "Thanks! Your message has been received. I'll reply within 24 hours."}</p>
        </form>
      </Reveal>
    </section>
  );
}
