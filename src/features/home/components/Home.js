import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Gauge,
  Github,
  Instagram,
  Layers,
  Linkedin,
  MapPin,
  Smartphone,
} from "lucide-react";
import Particle from "../../../components/common/Particle";
import Type from "./Type";
import portrait from "../../../Assets/avatar.png";
import speedome from "../../../Assets/Projects/speedome_app.png";
import vitara from "../../../Assets/Projects/vitara-app.png";
import rootments from "../../../Assets/Projects/rootments-app.png";

const CHAPTERS = [
  { id: "story-opening", label: "Opening" },
  { id: "story-journey", label: "Journey" },
  { id: "story-craft", label: "Craft" },
  { id: "story-proof", label: "Proof" },
  { id: "story-numbers", label: "Numbers" },
  { id: "story-next", label: "Next chapter" },
];

const PROJECTS = [
  {
    id: "speedome",
    scene: "Scene 01",
    title: "Speedome",
    subtitle: "Home services, without the phone-call marathon",
    problem:
      "The AC stops working, a pipe starts leaking — and finding a trusted professional begins with a dozen uncertain phone calls.",
    built:
      "I built an on-demand booking platform that connects people with skilled professionals, so services like AC repair, plumbing and electrical work can be scheduled from one place.",
    image: speedome,
    alt: "Speedome app screens for booking home services",
    tags: ["Service booking", "Marketplace flow", "Flutter"],
    links: [
      { label: "View code", href: "https://github.com/nidhinpc/zeuo_near" },
      {
        label: "Download app",
        href: "https://drive.google.com/file/d/1AgGJt40QQeJzk2t2bA_R5nNQJpqx3rjJ/view?usp=drive_link",
      },
    ],
  },
  {
    id: "vitara",
    scene: "Scene 02",
    title: "Vitara Gold",
    subtitle: "Saving in gold, from a phone screen",
    problem:
      "Gold feels like a safe place to save, but buying and storing it physically is expensive, inconvenient and hard to do in small amounts.",
    built:
      "Vitara Gold lets people invest in 24K digital gold directly from their smartphone — buying, holding and managing savings without physical storage. It is published on the Play Store.",
    image: vitara,
    alt: "Vitara Gold app screens showing digital gold savings",
    tags: ["Fintech", "Digital gold", "Published app"],
    links: [
      {
        label: "View on Play Store",
        href: "https://play.google.com/store/apps/details?id=platform.corevant.vitara_gold",
      },
    ],
  },
  {
    id: "rootments",
    scene: "Scene 03",
    title: "Rootments Learn",
    subtitle: "One workspace for a whole team",
    problem:
      "Employee profiles, branch details and lead information scattered across chats and spreadsheets slow a team down and make follow-ups easy to miss.",
    built:
      "Rootments Learn brings that workflow into one app, helping employees manage their profiles, update branch details and submit lead information while staying connected and productive.",
    image: rootments,
    alt: "Rootments Learn app screens for employee workflow and training",
    tags: ["Employee workflow", "Lead management", "Published app"],
    links: [
      {
        label: "View on Play Store",
        href: "https://play.google.com/store/apps/details?id=com.rootments.rootments_sales",
      },
    ],
  },
];

const CRAFT = [
  {
    icon: Layers,
    title: "Clean architecture",
    text: "MVVM and clean-architecture patterns that keep features testable, readable and ready to grow.",
  },
  {
    icon: Cloud,
    title: "Connected by default",
    text: "Firebase and REST integrations for real-time data, authentication and the services behind the screen.",
  },
  {
    icon: Smartphone,
    title: "Pixel-perfect UI",
    text: "Interfaces built carefully for iOS and Android, so the design intent survives every screen size.",
  },
  {
    icon: Gauge,
    title: "Performance first",
    text: "Fast, responsive apps that respect the user's time — and their battery.",
  },
];

function Reveal({ children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ChapterHeading({ number, kicker, title, id }) {
  return (
    <Reveal className="story-chapter-heading">
      <p className="story-eyebrow">
        <span>{number}</span> {kicker}
      </p>
      <h2 id={id}>{title}</h2>
    </Reveal>
  );
}

function Home() {
  const storyRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const scrollToChapter = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const chapterProps = (index) => ({
    onViewportEnter: () => setActiveChapter(index),
    viewport: { amount: 0.35 },
  });

  const currentProject = PROJECTS[activeProject];

  return (
    <div className="story" ref={storyRef}>
      <Particle />

      <nav className="story-rail" aria-label="Story chapters">
        <span className="story-rail-track" aria-hidden="true">
          <motion.span
            className="story-rail-fill"
            style={{ scaleY: progress }}
          />
        </span>
        {CHAPTERS.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            className={
              index === activeChapter
                ? "story-rail-dot is-active"
                : "story-rail-dot"
            }
            aria-label={`Go to chapter ${index + 1}: ${chapter.label}`}
            aria-current={index === activeChapter ? "true" : undefined}
            onClick={() => scrollToChapter(chapter.id)}
          >
            <span className="story-rail-label">{chapter.label}</span>
          </button>
        ))}
      </nav>

      <motion.section
        id="story-opening"
        className="story-chapter story-hero"
        aria-labelledby="story-hero-title"
        {...chapterProps(0)}
      >
        <div className="story-hero-copy">
          <Reveal>
            <p className="story-eyebrow">
              <span>Chapter 01</span> The opening
            </p>
            <h1 id="story-hero-title">
              I&rsquo;m <span className="purple">Nidhin PC</span>.
              <span className="story-hero-line">
                I build apps that solve everyday problems.
              </span>
            </h1>
            <div
              className="story-type"
              aria-label="Junior Flutter and mobile application developer"
            >
              <Type />
            </div>
            <p className="story-lede">
              Every app starts as a small frustration in someone&rsquo;s day.
              My job is to turn that moment into a product that feels simple,
              fast and quietly premium.
            </p>
            <ul className="story-meta">
              <li>
                <MapPin size={16} aria-hidden="true" /> Hor Al Anz, Dubai
              </li>
              <li>Building since 2024</li>
              <li>Flutter &amp; Dart</li>
            </ul>
            <div className="story-actions">
              <Link to="/project" className="story-btn story-btn-primary">
                Explore projects <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="story-btn story-btn-ghost">
                Start a conversation
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal className="story-hero-visual" delay={0.15}>
          <div className="story-portrait">
            <img src={portrait} alt="Portrait of Nidhin PC" />
            <p className="story-portrait-caption">
              Mobile Application Developer
            </p>
          </div>
        </Reveal>
        <button
          type="button"
          className="story-scroll-cue"
          onClick={() => scrollToChapter("story-journey")}
        >
          Scroll the story <ArrowDown size={16} aria-hidden="true" />
        </button>
      </motion.section>

      <motion.section
        id="story-journey"
        className="story-chapter"
        aria-labelledby="story-journey-title"
        {...chapterProps(1)}
      >
        <ChapterHeading
          number="Chapter 02"
          kicker="The journey"
          title="It started with one decision in 2024."
          id="story-journey-title"
        />
        <div className="story-timeline">
          <Reveal className="story-beat">
            <p className="story-beat-marker">2024</p>
            <h3>The first line of code</h3>
            <p>
              I started building mobile apps and chose Flutter &amp; Dart as
              the craft to master — one codebase, two platforms, no
              compromises on feel.
            </p>
          </Reveal>
          <Reveal className="story-beat" delay={0.1}>
            <p className="story-beat-marker">Then</p>
            <h3>From screens to systems</h3>
            <p>
              Pretty screens were not enough. I learned clean architecture,
              state management and cloud integrations so apps stay reliable
              as they grow.
            </p>
          </Reveal>
          <Reveal className="story-beat" delay={0.2}>
            <p className="story-beat-marker">Today</p>
            <h3>Building from Dubai</h3>
            <p>
              Now based in Hor Al Anz, Dubai, I ship production apps —
              including published fintech and team-workflow products used by
              real people.
            </p>
          </Reveal>
        </div>
      </motion.section>

      <motion.section
        id="story-craft"
        className="story-chapter"
        aria-labelledby="story-craft-title"
        {...chapterProps(2)}
      >
        <ChapterHeading
          number="Chapter 03"
          kicker="The craft"
          title="How a problem becomes a product."
          id="story-craft-title"
        />
        <Reveal>
          <p className="story-lede story-lede-wide">
            I specialise in pixel-perfect, cross-platform experiences for iOS
            and Android — engineered to be as performant as they are visually
            engaging.
          </p>
        </Reveal>
        <div className="story-craft-grid">
          {CRAFT.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="story-craft-card">
                <item.icon size={26} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="story-proof"
        className="story-chapter story-proof"
        aria-labelledby="story-proof-title"
        {...chapterProps(3)}
      >
        <ChapterHeading
          number="Chapter 04"
          kicker="The proof"
          title="Three problems. Three products."
          id="story-proof-title"
        />
        <div className="story-proof-layout">
          <div className="story-scenes">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                className="story-scene"
                onViewportEnter={() => setActiveProject(index)}
                viewport={{ amount: 0.55 }}
              >
                <Reveal>
                  <p className="story-eyebrow">
                    <span>{project.scene}</span> {project.title}
                  </p>
                  <h3>{project.subtitle}</h3>
                  <img
                    className="story-scene-image"
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                  />
                  <p className="story-scene-label">The problem</p>
                  <p>{project.problem}</p>
                  <p className="story-scene-label">What I built</p>
                  <p>{project.built}</p>
                  <ul className="story-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="story-actions">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        className="story-btn story-btn-ghost"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </Reveal>
              </motion.article>
            ))}
          </div>

          <div className="story-phone-wrap" aria-hidden="true">
            <div className="story-phone">
              <span className="story-phone-notch" />
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentProject.id}
                  src={currentProject.image}
                  alt=""
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <p className="story-phone-caption">{currentProject.title}</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="story-numbers"
        className="story-chapter"
        aria-labelledby="story-numbers-title"
        {...chapterProps(4)}
      >
        <ChapterHeading
          number="Chapter 05"
          kicker="The numbers"
          title="A short story, already shipping."
          id="story-numbers-title"
        />
        <div className="story-numbers">
          <Reveal className="story-number">
            <p className="story-number-value">1+</p>
            <p>Years of experience</p>
          </Reveal>
          <Reveal className="story-number" delay={0.1}>
            <p className="story-number-value">10+</p>
            <p>Projects delivered</p>
          </Reveal>
          <Reveal className="story-number" delay={0.2}>
            <p className="story-number-value">2024</p>
            <p>The year it started</p>
          </Reveal>
          <Reveal className="story-number" delay={0.3}>
            <p className="story-number-value">Dubai</p>
            <p>Where I build from</p>
          </Reveal>
        </div>
        <Reveal>
          <blockquote className="story-quote">
            &ldquo;Efficiency in code, impact in reality.&rdquo;
          </blockquote>
        </Reveal>
      </motion.section>

      <motion.section
        id="story-next"
        className="story-chapter story-finale"
        aria-labelledby="story-next-title"
        {...chapterProps(5)}
      >
        <Reveal>
          <p className="story-eyebrow">
            <span>Final chapter</span> Yours
          </p>
          <h2 id="story-next-title">
            Your idea could be the{" "}
            <span className="purple">next chapter</span>.
          </h2>
          <p className="story-lede story-lede-wide">
            Have a problem worth solving, a product to build, or a team that
            needs a Flutter developer? Let&rsquo;s write what happens next.
          </p>
          <div className="story-actions story-actions-center">
            <Link to="/contact" className="story-btn story-btn-primary">
              Start a conversation <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/project" className="story-btn story-btn-ghost">
              See all projects
            </Link>
          </div>
          <ul className="story-socials">
            <li>
              <a
                href="https://github.com/nidhinpc"
                target="_blank"
                rel="noreferrer"
                aria-label="Nidhin PC on GitHub"
              >
                <Github size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/nidhinpc316/"
                target="_blank"
                rel="noreferrer"
                aria-label="Nidhin PC on LinkedIn"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/_nidhin_p_c_/"
                target="_blank"
                rel="noreferrer"
                aria-label="Nidhin PC on Instagram"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </Reveal>
      </motion.section>
    </div>
  );
}

export default Home;
