import Reveal from "@/components/Reveal";
import { profile, services, steps, technologies } from "@/lib/content";

export default function Home() {
  return (
    <>
      <nav aria-label="Main">
        <div>
          <a className="logo" href="#top">
            <b className="mark" aria-hidden="true">GV</b>
            <strong>GV-Consult</strong>
          </a>
          <span>
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a className="opt" href="#about">About</a>
            <a href="#contact">Contact</a>
          </span>
        </div>
      </nav>

      <main id="top">
        <section>
          <Reveal>
            <p className="eyebrow">Business-IT Consulting</p>
            <h1>
              Technology that
              <br />
              <span className="gradient">moves business forward.</span>
            </h1>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="btn" href="#contact">Request a consultation</a>
              <a className="more" href="#services">Our services</a>
            </div>
          </Reveal>
        </section>

        <section className="alt" id="services">
          <Reveal>
            <h2>From business need to IT solution.</h2>
            <p className="lead">
              Consulting and development services for Business-IT projects, from first analysis to rollout.
            </p>
            <div className="grid">
              {services.map((service) => (
                <article className="tile" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <small>{service.stack}</small>
                </article>
              ))}
            </div>
            <ul className="chips" aria-label="Technologies">
              {technologies.map((tech) => (
                <li key={tech.name}>
                  <img src={tech.icon} alt="" />
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="approach">
          <Reveal>
            <h2>How we work.</h2>
            <ol className="grid steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className="alt" id="about">
          <Reveal>
            <h2>About GV-Consult.</h2>
            <p className="lead">
              A Business-IT consultancy founded by Gersi Veshi, connecting business requirements with
              hands-on technical delivery.
            </p>
          </Reveal>
        </section>

        <section id="contact">
          <Reveal>
            <h2>Let&apos;s talk.</h2>
            <p className="lead">Tell us about your project.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${profile.email}`}>Send an email</a>
              <a className="more" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="more" href={profile.github} target="_blank" rel="noopener">GitHub</a>
            </div>
            <address className="details">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a>
            </address>
          </Reveal>
        </section>
      </main>

      <footer>
        <div>
          <p>© {new Date().getFullYear()} GV-Consult</p>
          {profile.imprint && <p>{profile.imprint}</p>}
        </div>
      </footer>
    </>
  );
}
