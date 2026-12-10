import { lazy, useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  CheckCircle2,
  Code2,
  Database,
  DraftingCompass,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Navigation from "./components/Navigation";
import SectionHeading from "./components/SectionHeading";
import ProjectShowcase from "./components/ProjectShowcase";
import CodeLab from "./components/CodeLab";
import {
  certifications,
  education,
  experience,
  prototypingImages,
  skillGroups,
} from "./data/portfolio";

const RobotArmFollower = lazy(() => import("./components/robot-arm/RobotArmFollower"));

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 560);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a
      className={`back-to-top${visible ? " back-to-top--visible" : ""}`}
      href="#home"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowDown size={17} />
    </a>
  );
}

function DesktopRobotArm() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1001px)");
    const updateVisibility = () => setIsDesktop(media.matches);
    updateVisibility();
    media.addEventListener("change", updateVisibility);
    return () => media.removeEventListener("change", updateVisibility);
  }, []);

  return isDesktop ? <RobotArmFollower /> : null;
}

function App() {
  const email = "vedsharma14863@gmail.com";
  const phone = "+918219866381";

  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid page-container">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={reveal}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <div className="availability"><span /> ROBOTICS &amp; AUTOMATION ENGINEER</div>
              <h1>
                Designing robotics and automation systems.
                <span> From concept to prototype.</span>
              </h1>
              <p className="hero-description">
                I&apos;m Ved Vrutt, a Robotics and Automation Engineer focused
                on embedded systems, autonomous robotics, industrial
                automation, and mechanical design.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore projects <ArrowRight size={17} />
                </a>
                <a
                  className="button button-secondary"
                  href="/resume.pdf"
                  download="Ved-Vrutt-Resume.pdf"
                >
                  Download resume <Download size={16} />
                </a>
              </div>
              <div className="hero-meta">
                <a href="#contact"><span className="meta-icon"><Mail size={15} /></span> Contact</a>
                <span className="meta-divider" />
                <a
                  href="https://www.linkedin.com/in/vedVrutt"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} />
                </a>
                <a
                  className="social-placeholder"
                  href="https://github.com/vedsharma14863"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github size={15} /> GitHub <ArrowUpRight size={12} />
                </a>
              </div>
            </motion.div>
          </div>
          <DesktopRobotArm />
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section section-about" id="about">
          <div className="page-container about-layout">
            <motion.div
              className="about-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={reveal}
              transition={{ duration: 0.55 }}
            >
              <SectionHeading
                eyebrow="Profile"
                title="About"
              />
              <p className="about-lead">
                I bring mechanical, electronic, and software systems together
                to develop practical robotics solutions.
              </p>
              <p className="body-copy">
                My experience includes robotics instruction, embedded systems,
                3D-printed component design, and industrial automation. My
                focus areas include autonomous systems and industrial robotics.
              </p>
              <a className="text-link" href="#experience">
                View experience <ArrowRight size={16} />
              </a>
            </motion.div>
            <motion.div
              className="about-aside"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              <div className="about-aside-top">
                <span className="aside-kicker"><span /> PROFILE</span>
                <span className="aside-code">VV / 01</span>
              </div>
              <div className="profile-monogram profile-photo">
                <img
                  src="/images/ved-vrutt-profile.png"
                  alt="Portrait of Ved Vrutt"
                  loading="lazy"
                />
              </div>
              <div className="about-aside-bottom">
                <div><span>01</span><p>Education<br />B.Tech · 2020–2024</p></div>
                <div><span>02</span><p>Experience<br />Robotics · 3D design</p></div>
                <div><span>03</span><p>Focus<br />Autonomy · industrial robotics</p></div>
              </div>
              <div className="aside-grid-mark" aria-hidden="true" />
            </motion.div>
          </div>
        </section>

        <ProjectShowcase />

        <section className="section section-prototyping" id="prototyping">
          <div className="page-container">
            <div className="prototype-heading">
              <SectionHeading
                eyebrow="Prototyping"
                title="Mechanical design and rapid prototyping"
                description="Design and fabrication of 3D-printed components for robotics applications."
              />
              <div className="prototype-stamp"><DraftingCompass size={22} /><span>DESIGN<br />TO BUILD</span></div>
            </div>
            <div className="prototype-gallery">
              {prototypingImages.map((item, index) => (
                <motion.figure
                  className={`prototype-card prototype-card-${index + 1}`}
                  key={item.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <figcaption>
                    <b>{item.label}</b>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <CodeLab />

        <section className="section section-experience" id="experience">
          <div className="page-container experience-layout">
            <div className="experience-intro">
              <SectionHeading
                eyebrow="Career"
                title="Professional experience"
                description="Robotics instruction and design, with an internship in industrial automation."
              />
            </div>
            <div className="timeline">
              {experience.map((item, index) => (
                <motion.article
                  className="timeline-item"
                  key={item.organization}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <div className="timeline-content">
                    <div className="timeline-topline">
                      <span className="timeline-duration">{item.duration}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <p className="timeline-organization">{item.organization}</p>
                    <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-skills" id="skills">
          <div className="page-container">
            <div className="skills-heading-row">
              <SectionHeading
                eyebrow="Expertise"
                title="Technical skills"
                description="Technologies used across programming, robotics, embedded systems, and engineering design."
              />
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = [Code2, Bot, DraftingCompass, Database][index];
                return (
                  <motion.article
                    className="skill-card"
                    key={group.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={reveal}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    <div className="skill-card-heading">
                      <span className="skill-icon"><Icon size={20} /></span>
                      <span className="skill-card-index">0{index + 1}</span>
                    </div>
                    <h3>{group.title}</h3>
                    <div className="skill-pills">
                      {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-education" id="education">
          <div className="page-container">
            <div className="education-columns">
              <div className="education-column">
                <SectionHeading
                  eyebrow="Academic background"
                  title="Education"
                />
                <div className="education-list">
                  {education.map((item, index) => (
                    <motion.article
                      className="education-item"
                      key={item.qualification}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      variants={reveal}
                      transition={{ duration: 0.45, delay: index * 0.08 }}
                    >
                      <span className="education-icon"><GraduationCap size={19} /></span>
                      <div className="education-detail">
                        <div className="education-topline"><span>{item.duration}</span><span>{item.result}</span></div>
                        <h3>{item.qualification}</h3>
                        <p>{item.focus} · {item.institution}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
              <div className="certification-column">
                <SectionHeading eyebrow="Professional development" title="Courses & certifications" />
                <div className="certification-list">
                  {certifications.map((item) => (
                    <div className="certification-item" key={item.title}>
                      <span className="certification-mark"><CheckCircle2 size={16} /></span>
                      <span className="certification-title">{item.title}</span>
                      <span className="certification-date">{item.date}</span>
                    </div>
                  ))}
                </div>
                <div className="award-card">
                  <div className="award-icon"><Award size={23} /></div>
                  <div>
                    <span className="eyebrow">Recognition</span>
                    <h3>Paint-D-Idea</h3>
                    <p>First place in a university-level innovation and entrepreneurship competition.</p>
                    <span className="award-type">UNIVERSITY COMPETITION</span>
                  </div>
                  <span className="award-star" aria-hidden="true">01</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-decoration" aria-hidden="true" />
          <div className="page-container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s discuss<br /><span>your next project.</span></h2>
              <p className="contact-lead">
                Open to engineering opportunities and collaboration in
                robotics and automation.
              </p>
              <a
                className="button button-light"
                href={`mailto:${email}?subject=Robotics%20and%20automation%20opportunity`}
              >
                Get in touch <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${email}`}><span><Mail size={17} /></span><span><small>EMAIL</small>{email}</span><ArrowUpRight size={15} /></a>
              <a href={`tel:${phone}`}><span><Phone size={17} /></span><span><small>PHONE</small>+91 8219866381</span><ArrowUpRight size={15} /></a>
              <a href="https://www.linkedin.com/in/vedVrutt" target="_blank" rel="noreferrer"><span><Linkedin size={17} /></span><span><small>LINKEDIN</small>LinkedIn profile</span><ArrowUpRight size={15} /></a>
              <div className="contact-location"><span><MapPin size={17} /></span><span><small>BASED IN</small>India</span></div>
              <a
                className="github-note"
                href="https://github.com/vedsharma14863"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} /> GitHub profile <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-container footer-inner">
          <a className="wordmark footer-wordmark" href="#home">
            <span className="wordmark-mark">V<span>.</span></span>
            <span className="wordmark-copy">VED VRUTT<small>ROBOTICS &amp; AUTOMATION</small></span>
          </a>
          <span className="footer-copy">© {new Date().getFullYear()} Ved Vrutt</span>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}

export default App;
