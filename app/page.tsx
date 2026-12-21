import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Header, LocalTime, CopyEmail } from "../components/controls";
import { Projects } from "../components/projects";
import { email, github, leetcode, linkedin, resume, experience, skills } from "./profile";

function Profiles() {
  return (
    <div className="profiles">
      <a href={github} aria-label="GitHub" title="GitHub">
        <Github />
      </a>
      <a href={linkedin} aria-label="LinkedIn" title="LinkedIn">
        <Linkedin />
      </a>
      <a href={leetcode} aria-label="LeetCode" title="LeetCode">
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M16 2 4.9 13.1a3.5 3.5 0 0 0 .1 5l2.7 2.7a4 4 0 0 0 5.7 0l2.3-2.2M8.3 9.7l1.6-1.5a4 4 0 0 1 5.7 0l2.2 2.1M11 14.7h10" />
        </svg>
      </a>
      <a href={"mailto:" + email} aria-label="Email Asjad" title="Email">
        <Mail />
      </a>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Header />
      <main>
        <section id="home" className="hero">
          <div className="container intro">
            <div className="hero-text">
              <div className="place">
                <MapPin size={16} />
                Mumbai, India
                <span className="dot" />
                <LocalTime />
              </div>
              <h1>
                Asjad Usmani<span>.</span>
              </h1>
              <p className="role">Software Engineer</p>
              <p className="bio">
                I build web applications with <strong>React</strong> and <strong>TypeScript</strong>
                , from interactive dashboards to tools that help developers explore code.
              </p>
              <div className="buttons">
                <a className="btn primary" href="#projects">
                  View projects <ArrowDown size={18} />
                </a>
                <a className="btn" href={resume}>
                  Request CV <ArrowUpRight size={17} />
                </a>
              </div>
              <Profiles />
            </div>
            <div className="art" aria-hidden="true">
              <div className="surface" />
              <div className="crosses">
                <i />
                <i />
                <i />
                <i />
              </div>
              <Image src="/trefoil.webp" width={1300} height={1300} alt="" preload unoptimized />
            </div>
          </div>
        </section>
        <section id="projects" className="container section">
          <div className="heading">
            <h2>
              Selected projects<span>.</span>
            </h2>
            <a className="more" href={github + "?tab=repositories"}>
              View GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <Projects />
        </section>
        <section id="experience" className="container section split">
          <h2>
            Experience<span>.</span>
          </h2>
          <div className="roles">
            {experience.map(({ focus, tools, text }) => (
              <article key={focus}>
                <h3>{focus}</h3>
                <p className="title">{tools}</p>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="container section split">
          <div>
            <h2>
              About me<span>.</span>
            </h2>
            <a className="more resume-link" href={resume}>
              Request résumé <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="about">
            <p>
              I’m a software engineer in Mumbai. I got interested in algorithms through C++, and I
              still spend time on LeetCode. That interest led me to NDEX, a project my team built to
              help developers make sense of unfamiliar code.
            </p>
            <p>
              Lately I’ve been exploring Java, Spring Boot and the way PostgreSQL executes queries.
            </p>
            <dl>
              {skills.map(([area, list]) => (
                <div key={area}>
                  <dt>{area}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
            <h3>Education & recognition</h3>
            <p>
              I earned my B.E. in Computer Engineering at M.H. Saboo Siddik College of Engineering,
              University of Mumbai, in 2026 with a CGPA of 8.90/10.
            </p>
            <p>
              I ranked first in my department in Semester 2 with a 9.55 and was a finalist at
              CosmoHack1.
            </p>
          </div>
        </section>
        <section id="contact" className="container section split">
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <div>
            <p>Hiring, planning a project or curious about my work? Send me a note.</p>
            <div className="email">
              <a href={"mailto:" + email}>
                {email}
                <ArrowUpRight />
              </a>
              <CopyEmail />
            </div>
            <Profiles />
          </div>
        </section>
      </main>
      <footer className="container">
        <span>© {new Date().getFullYear()} Asjad Usmani</span>
        <a href="#home" className="more">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
