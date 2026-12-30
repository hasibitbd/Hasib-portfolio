import type { CSSProperties, FormEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronUp,
  Cloud,
  Download,
  ExternalLink,
  Flame,
  Flag,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Phone,
  Radar,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import { CertLogo } from './components/CertLogos';
import hasibPhoto from './assets/hasib.jpeg';
import capstoneArchitecture from './assets/capstone-architecture.webp';
import {
  ArticleItem,
  ProjectCategory,
  ProjectItem,
  articles,
  capstoneProject,
  certifications,
  education,
  engagementModes,
  experience,
  focusAreas,
  heroStats,
  profile,
  projects,
  skillGroups,
  tryHackMeSpotlight,
} from './data/portfolioData';

type ContactForm = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type CapstoneTab = 'overview' | 'telemetry' | 'workflow';

const initialForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const navLinks = [
  ['Focus', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Certs', '#certifications'],
  ['Projects', '#projects'],
  ['Capstone', '#capstone'],
  ['Articles', '#articles'],
  ['Contact', '#contact'],
] as const;

const filterOptions: Array<'All' | ProjectCategory> = [
  'All',
  'SOC & SIEM',
  'Network & Firewall',
  'Infrastructure & Cloud',
];

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

function getFocusIcon(icon: (typeof focusAreas)[number]['icon']): ReactNode {
  switch (icon) {
    case 'radar':
      return <Radar size={22} />;
    case 'shield':
      return <ShieldCheck size={22} />;
    case 'firewall':
      return <Flame size={22} />;
    case 'server':
      return <Server size={22} />;
    case 'cloud':
      return <Cloud size={22} />;
    case 'sparkles':
      return <Sparkles size={22} />;
  }
}

function getProjectIcon(icon: ProjectItem['icon']): ReactNode {
  switch (icon) {
    case 'soc':
      return <ShieldAlert size={28} />;
    case 'network':
      return <Network size={28} />;
    case 'firewall':
      return <Lock size={28} />;
    case 'cloud':
      return <Cloud size={28} />;
    case 'datacenter':
      return <Server size={28} />;
    case 'retail':
      return <Building2 size={28} />;
  }
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('hasib-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [capstoneTab, setCapstoneTab] = useState<CapstoneTab>('telemetry');
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [capstoneModalOpen, setCapstoneModalOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('#home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('hasib-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(y > 420);
      setHeaderScrolled(y > 24);
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!elements.length) return;
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ids = navLinks.map(([, href]) => href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveNav(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((sec) => navObserver.observe(sec));
    return () => navObserver.disconnect();
  }, []);

  const handleCardPointerMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const anyModalOpen = Boolean(
    selectedProject || selectedArticle || capstoneModalOpen || lightboxOpen
  );

  useEffect(() => {
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          setSelectedProject(null);
          setSelectedArticle(null);
          setCapstoneModalOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anyModalOpen, lightboxOpen]);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const countForFilter = (filter: 'All' | ProjectCategory) =>
    filter === 'All'
      ? projects.length
      : projects.filter((project) => project.category === filter).length;

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error');
      setStatusText(
        `Contact form is temporarily unavailable. Please email me directly at ${profile.email}.`
      );
      return;
    }
    setStatus('loading');
    setStatusText('Sending your message...');

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanPhone = form.phone.trim() || 'Not provided';
    const cleanSubject = form.subject.trim();
    const cleanMessage = form.message.trim();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: cleanSubject,
          message: cleanMessage,
          botcheck: '',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setForm(initialForm);
        setStatus('success');
        setStatusText('Thank you! Your message has been sent successfully.');
      } else {
        setStatus('error');
        setStatusText(result.message || 'Something went wrong. Please try again later.');
      }
    } catch {
      setStatus('error');
      setStatusText('Network error. Please check your internet connection and try again.');
    }
  };

  const totalSeverity = capstoneProject.severityBreakdown.reduce(
    (sum, item) => sum + item.count,
    0
  );
  const donutRadius = 56;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let cumulativeOffset = 0;

  return (
    <div className="app-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="ambient-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>

      <header className={headerScrolled ? 'site-header scrolled' : 'site-header'}>
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Go to top">
            <img src={hasibPhoto} alt={profile.name} />
            <span className="brand-text">
              {profile.monogram}
              <span className="brand-dot">.</span>
            </span>
          </a>

          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={activeNav === href ? 'nav-active' : undefined}
                onClick={() => {
                  setActiveNav(href);
                  setMenuOpen(false);
                }}
              >
                {label}
              </a>
            ))}
            <a
              className="btn btn-cv mobile-nav-cv"
              href={profile.cv}
              download
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} /> Download CV
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn theme-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="btn btn-cv header-cv-btn" href={profile.cv} download>
              <Download size={16} /> CV
            </a>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="section hero">
          <div className="hero-content hero-enter">
            <div className="status-pill">
              <span className="pulse-dot" />
              <span>{profile.statusText}</span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>

            <p className="hero-role" aria-live="polite">
              <span className="role-prefix">&gt;_</span>{' '}
              <span key={roleIndex} className="role-value">
                {profile.roles[roleIndex]}
              </span>
              <span className="role-caret" aria-hidden="true" />
            </p>

            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="#projects">
                <Layers size={17} /> View Projects
              </a>
              <a className="btn btn-cv" href={profile.cv} download>
                <Download size={17} /> Download CV
              </a>
              <a className="btn btn-ghost" href="#contact">
                Get in Touch <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="social-links">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.tryhackme}
                target="_blank"
                rel="noreferrer"
                aria-label="TryHackMe profile"
              >
                <Flag size={18} />
                <span>TryHackMe</span>
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send email">
                <Mail size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="hero-visual hero-enter-delay">
            <div className="portrait-frame">
              <div className="portrait-glow" aria-hidden="true" />
              <img src={hasibPhoto} alt="Md Hasibul Islam portrait" />
              <div className="portrait-badge badge-top">
                <Trophy size={15} />
                <span>TryHackMe Top 3%</span>
              </div>
              <div className="portrait-badge badge-bottom">
                <ShieldCheck size={15} />
                <span>CySA+ · AWS SAA · CCNA</span>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS STRIP */}
        <section className="section stats-section" aria-label="Key career highlights" data-reveal>
          <div className="stats-grid">
            {heroStats.map((stat, idx) => (
              <div
                className="surface-card stat-card reveal-stagger"
                style={{ '--stagger': idx } as CSSProperties}
                key={stat.label}
              >
                <strong className="stat-value">{stat.value}</strong>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CORE FOCUS */}
        <section id="about" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="CORE CAPABILITIES"
            title="Defensive Security & Enterprise Operations"
            subtitle="Practical blue-team operations grounded in five years of multi-site network, server, identity, and cloud administration."
          />
          <div className="cards-grid focus-grid">
            {focusAreas.map((area, idx) => (
              <article
                className="surface-card focus-card spotlight-card reveal-stagger"
                style={{ '--stagger': idx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={area.id}
              >
                <div className="focus-icon">{getFocusIcon(area.icon)}</div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <div className="chip-row">
                  {area.tags.map((tag, tagIdx) => (
                    <span
                      className="chip chip-wave"
                      style={{ '--chip-i': tagIdx } as CSSProperties}
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="CAREER & ACADEMICS"
            title="Experience & Education"
            subtitle="Five-plus years progressing from enterprise IT operations to active Network & Information Security Engineering."
          />

          <div className="timeline-grid">
            <div className="timeline-col">
              <div className="col-heading">
                <Briefcase size={19} />
                <h3>Professional Experience</h3>
              </div>
              <div className="timeline-track">
                {experience.map((item, idx) => (
                  <article
                    className="surface-card timeline-card reveal-stagger"
                    style={{ '--stagger': idx } as CSSProperties}
                    key={`${item.title}-${item.period}`}
                  >
                    <span className="timeline-node" aria-hidden="true" />
                    <div className="timeline-meta">
                      <span className="mono-badge">{item.period}</span>
                      {item.badge && <span className="live-badge">{item.badge}</span>}
                    </div>
                    <h4>{item.title}</h4>
                    <p className="timeline-org">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    {item.bullets && (
                      <ul className="timeline-list">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div className="timeline-col">
              <div className="col-heading">
                <GraduationCap size={19} />
                <h3>Education</h3>
              </div>
              <div className="timeline-track">
                {education.map((item, idx) => (
                  <article
                    className="surface-card timeline-card reveal-stagger"
                    style={{ '--stagger': idx } as CSSProperties}
                    key={`${item.title}-${item.period}`}
                  >
                    <span className="timeline-node" aria-hidden="true" />
                    <div className="timeline-meta">
                      <span className="mono-badge">{item.period}</span>
                      {item.badge && <span className="accent-badge">{item.badge}</span>}
                    </div>
                    <h4>{item.title}</h4>
                    <p className="timeline-org">{item.organization}</p>
                    {item.description && <p className="timeline-desc">{item.description}</p>}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS MATRIX */}
        <section id="skills" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="TECHNICAL TOOLKIT"
            title="Skills & Platforms"
            subtitle="Organized by operational domain — clearly separating production tools from hands-on lab and certification knowledge."
          />

          <div className="skills-matrix">
            {skillGroups.map((group, groupIdx) => (
              <div
                className="surface-card skill-group-card spotlight-card reveal-stagger"
                style={{ '--stagger': groupIdx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={group.title}
              >
                <h3>{group.title}</h3>
                <p className="skill-group-sub">{group.subtitle}</p>
                <div className="chip-row">
                  {group.items.map((item, itemIdx) => (
                    <span
                      className="chip chip-solid chip-wave"
                      style={{ '--chip-i': itemIdx } as CSSProperties}
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS & TRYHACKME */}
        <section id="certifications" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="CREDENTIALS & PRACTICE"
            title="Certifications & TryHackMe"
            subtitle="Industry-recognized defensive security, networking, cloud, and AI security certifications paired with continuous hands-on labs."
          />

          <div className="surface-card thm-banner">
            <div className="thm-info">
              <div className="thm-icon">
                <Trophy size={26} />
              </div>
              <div>
                <p className="eyebrow tight">TRYHACKME GLOBAL RANKING</p>
                <h3>
                  {tryHackMeSpotlight.rank} Globally · {tryHackMeSpotlight.league}
                </h3>
                <p>
                  {tryHackMeSpotlight.path} · {tryHackMeSpotlight.events}
                </p>
              </div>
            </div>
            <a
              className="btn btn-primary"
              href={tryHackMeSpotlight.url}
              target="_blank"
              rel="noreferrer"
            >
              Verify Profile <ExternalLink size={16} />
            </a>
          </div>

          <div className="certs-grid">
            {certifications.map((cert, idx) => (
              <div
                className={cert.highlight ? 'surface-card cert-tile spotlight-card reveal-stagger featured' : 'surface-card cert-tile spotlight-card reveal-stagger'}
                style={{ '--stagger': idx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={cert.title}
              >
                <div className="cert-tile-head">
                  <CertLogo id={cert.id} />
                  <span className="cert-cat">{cert.category}</span>
                </div>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED PROJECTS */}
        <section id="projects" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="SELECTED WORK"
            title="Production & Enterprise Projects"
            subtitle="Real-world SOC, firewall, migration, and multi-site infrastructure deployments. Click any card for full details."
          />

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {filterOptions.map((option) => (
              <button
                type="button"
                key={option}
                className={activeFilter === option ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setActiveFilter(option)}
              >
                {option} <span className="filter-count">{countForFilter(option)}</span>
              </button>
            ))}
          </div>

          <div className="cards-grid projects-grid" key={activeFilter}>
            {filteredProjects.map((project, idx) => (
              <article
                className={`surface-card project-card spotlight-card card-enter accent-${project.accent}`}
                style={{ '--stagger': idx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="project-banner">
                  <div className="project-icon-wrap">{getProjectIcon(project.icon)}</div>
                  <span className="project-cat">{project.category}</span>
                </div>
                <p className="project-org">{project.org}</p>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="chip-row">
                  {project.stack.slice(0, 4).map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-cta">
                  <span>View case study</span>
                  <ArrowUpRight size={16} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CAPSTONE SPOTLIGHT */}
        <section id="capstone" className="section section-divider" data-reveal>
          <div className="capstone-shell surface-card">
            <div className="capstone-top">
              <div>
                <p className="eyebrow">{capstoneProject.eyebrow}</p>
                <h2 className="capstone-title">{capstoneProject.title}</h2>
                <p className="capstone-subtitle">{capstoneProject.subtitle}</p>
              </div>
              <span className="verified-pill">
                <CheckCircle2 size={14} /> {capstoneProject.badge}
              </span>
            </div>

            {/* KPI Row */}
            <div className="capstone-kpis">
              {capstoneProject.kpis.map((kpi) => (
                <div className="kpi-box" key={kpi.label}>
                  <span className="kpi-label">{kpi.label}</span>
                  <strong className="kpi-value">{kpi.value}</strong>
                  <span className="kpi-sub">{kpi.sub}</span>
                </div>
              ))}
            </div>

            {/* Interactive Tabs */}
            <div className="tab-bar" role="tablist" aria-label="Capstone views">
              <button
                type="button"
                role="tab"
                aria-selected={capstoneTab === 'telemetry'}
                className={capstoneTab === 'telemetry' ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setCapstoneTab('telemetry')}
              >
                <Activity size={15} /> Telemetry Dashboard
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={capstoneTab === 'workflow'}
                className={capstoneTab === 'workflow' ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setCapstoneTab('workflow')}
              >
                <Terminal size={15} /> Attack vs. Defense Lab
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={capstoneTab === 'overview'}
                className={capstoneTab === 'overview' ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setCapstoneTab('overview')}
              >
                <Layers size={15} /> Architecture
              </button>
            </div>

            {capstoneTab === 'overview' && (
              <div className="capstone-panel panel-enter" key="tab-overview">
                <button
                  type="button"
                  className="arch-preview"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Zoom full Capstone architecture diagram"
                >
                  <img
                    src={capstoneArchitecture}
                    alt="Automated VAPT-Driven Adaptive Security Framework Architecture Diagram"
                  />
                  <span className="arch-zoom-hint">
                    <ZoomIn size={15} /> Click to inspect full diagram
                  </span>
                </button>
                <div className="zones-grid">
                  {capstoneProject.zones.map((zone) => (
                    <div className="zone-card" key={zone.name}>
                      <span className="mono-badge">{zone.cidr}</span>
                      <h4>{zone.name}</h4>
                      <p>{zone.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {capstoneTab === 'telemetry' && (
              <div className="capstone-panel telemetry-grid panel-enter" key="tab-telemetry">
                <div className="telemetry-card">
                  <h4>DefectDojo Severity Breakdown</h4>
                  <div className="donut-layout">
                    <svg
                      width="156"
                      height="156"
                      viewBox="0 0 156 156"
                      role="img"
                      aria-label="DefectDojo finding severity distribution totaling 86 findings"
                    >
                      <circle
                        cx="78"
                        cy="78"
                        r={donutRadius}
                        fill="none"
                        stroke="var(--border-subtle)"
                        strokeWidth="20"
                      />
                      {capstoneProject.severityBreakdown.map((item) => {
                        const length = (item.count / totalSeverity) * donutCircumference;
                        const offset = cumulativeOffset;
                        cumulativeOffset += length;
                        return (
                          <circle
                            key={item.label}
                            cx="78"
                            cy="78"
                            r={donutRadius}
                            fill="none"
                            stroke={item.color}
                            strokeWidth="20"
                            strokeDasharray={`${length} ${donutCircumference}`}
                            strokeDashoffset={-offset}
                            transform="rotate(-90 78 78)"
                          />
                        );
                      })}
                      <text
                        x="78"
                        y="74"
                        textAnchor="middle"
                        fill="var(--text)"
                        fontSize="24"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        86
                      </text>
                      <text
                        x="78"
                        y="94"
                        textAnchor="middle"
                        fill="var(--text-secondary)"
                        fontSize="11"
                      >
                        Findings
                      </text>
                    </svg>
                    <div className="donut-legend">
                      {capstoneProject.severityBreakdown.map((item) => (
                        <div className="legend-item" key={item.label}>
                          <span>
                            <i className="legend-dot" style={{ background: item.color }} />
                            {item.label}
                          </span>
                          <span className="mono-text">
                            <strong>{item.count}</strong> ({item.active} active)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="telemetry-card">
                  <h4>Elastic SIEM Rules (1,176 Active Alerts)</h4>
                  <div className="rules-list">
                    {capstoneProject.siemRules.map((rule) => (
                      <div className="rule-row" key={rule.name}>
                        <div className="rule-meta">
                          <span className="mono-text rule-name">{rule.name}</span>
                          <span className="mono-text rule-count">
                            {rule.count} ({rule.pct}%)
                          </span>
                        </div>
                        <div className="rule-track">
                          <div
                            className="rule-fill"
                            style={{
                              width: `${Math.max(rule.pct, 3)}%`,
                              background: rule.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {capstoneTab === 'workflow' && (
              <div className="capstone-panel panel-enter" key="tab-workflow">
                <div className="workflow-grid">
                  {capstoneProject.workflowSteps.map((ws) => (
                    <div className="workflow-card" key={ws.step}>
                      <span className="mono-badge">STEP {ws.step}</span>
                      <h4>{ws.title}</h4>
                      <p>{ws.text}</p>
                    </div>
                  ))}
                </div>
                <div className="table-wrap">
                  <table className="sim-table">
                    <thead>
                      <tr>
                        <th>Tool / Phase</th>
                        <th>Lab Command</th>
                        <th>Defense Outcome</th>
                        <th>SIEM Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      {capstoneProject.attackSimulation.map((row) => (
                        <tr key={row.tool}>
                          <td><strong>{row.tool}</strong></td>
                          <td><code>{row.command}</code></td>
                          <td>{row.result}</td>
                          <td><span className="mono-inline">{row.evidence}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="capstone-footer">
              <div className="chip-row">
                {capstoneProject.stack.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setCapstoneModalOpen(true)}
              >
                Full Case Study <ArrowUpRight size={16} />
              </button>
            </div>
            <p className="lab-disclaimer">{capstoneProject.note}</p>
          </div>
        </section>

        {/* ARTICLES */}
        <section id="articles" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="FIELD NOTES"
            title="Technical Writing"
            subtitle="Concise notes on Elastic SIEM triage, closed-loop SOC automation, and resilient multi-site networks."
          />

          <div className="cards-grid articles-grid">
            {articles.map((article, idx) => (
              <article
                className="surface-card article-card spotlight-card reveal-stagger"
                style={{ '--stagger': idx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedArticle(article);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="article-meta">
                  <span className="mono-badge">{article.category}</span>
                  <span>
                    {article.date} · {article.readTime}
                  </span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <div className="card-cta">
                  <BookOpen size={15} />
                  <span>Read article</span>
                  <ArrowUpRight size={15} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ENGAGEMENT */}
        <section id="opportunities" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="WORK TOGETHER"
            title="How I Can Help"
            subtitle="Available for full-time defensive security roles and targeted SIEM or network hardening engagements."
          />

          <div className="cards-grid engagement-grid">
            {engagementModes.map((mode, idx) => (
              <article
                className={idx === 0 ? 'surface-card engage-card spotlight-card reveal-stagger primary' : 'surface-card engage-card spotlight-card reveal-stagger'}
                style={{ '--stagger': idx } as CSSProperties}
                onMouseMove={handleCardPointerMove}
                key={mode.title}
              >
                <span className="engage-badge">{mode.badge}</span>
                <h3>{mode.title}</h3>
                <p className="engage-sub">{mode.subtitle}</p>
                <p className="engage-desc">{mode.description}</p>
                <ul className="engage-list">
                  {mode.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <a className={idx === 0 ? 'btn btn-primary full-w' : 'btn btn-surface full-w'} href="#contact">
                  {mode.cta}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section-divider" data-reveal>
          <SectionHeader
            eyebrow="GET IN TOUCH"
            title="Contact Me"
            subtitle="Reach out for SOC Analyst, Network Security Engineer, or SIEM consulting opportunities."
          />

          <div className="contact-grid">
            <div className="surface-card contact-info-card">
              <div className="contact-profile">
                <img src={hasibPhoto} alt={profile.name} />
                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.headline}</p>
                </div>
              </div>

              <div className="contact-rows">
                <a href={profile.phoneHref} className="contact-row">
                  <span className="contact-icon"><Phone size={18} /></span>
                  <span>
                    <small>Phone</small>
                    <strong>{profile.phone}</strong>
                  </span>
                </a>
                <a href={`mailto:${profile.email}`} className="contact-row">
                  <span className="contact-icon"><Mail size={18} /></span>
                  <span>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </span>
                </a>
                <div className="contact-row static">
                  <span className="contact-icon"><MapPin size={18} /></span>
                  <span>
                    <small>Location</small>
                    <strong>{profile.location}</strong>
                  </span>
                </div>
              </div>

              <div className="contact-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href={profile.tryhackme} target="_blank" rel="noreferrer" aria-label="TryHackMe">
                  <Flag size={18} />
                </a>
                <a className="btn btn-cv cv-inline-btn" href={profile.cv} download>
                  <Download size={16} /> Download CV
                </a>
              </div>
            </div>

            <form className="surface-card contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  <span>Your Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Md Rahim"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Optional"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </label>
              </div>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="SOC Analyst Role / Security Inquiry"
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Share role details, timeline, or project scope..."
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  required
                  minLength={10}
                />
              </label>

              <input
                type="checkbox"
                name="botcheck"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <button className="btn btn-primary full-w" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? <Loader2 className="spin" size={17} /> : <Send size={17} />}
                Send Message
              </button>
              {statusText && <p className={`form-status ${status}`}>{statusText}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand" href="#home">
            <img src={hasibPhoto} alt={profile.name} />
            <span className="brand-text">
              {profile.monogram}
              <span className="brand-dot">.</span>
            </span>
          </a>
          <p className="footer-copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="footer-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.tryhackme} target="_blank" rel="noreferrer">TryHackMe</a>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <a className="scroll-top" href="#home" aria-label="Back to top">
          <ChevronUp size={20} />
        </a>
      )}

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-dialog surface-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
            <div className="modal-eyebrow-row">
              <span className="mono-badge">{selectedProject.category}</span>
              <span className="muted-meta">{selectedProject.org}</span>
            </div>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <p className="modal-lead">{selectedProject.overview}</p>

            <h3 className="modal-subhead">Key Contributions</h3>
            <ul className="modal-list">
              {selectedProject.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="outcome-box">
              <strong>Outcome:</strong> {selectedProject.outcome}
            </div>

            <div className="chip-row modal-chips">
              {selectedProject.stack.map((tech) => (
                <span className="chip chip-solid" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CAPSTONE FULL CASE STUDY MODAL */}
      {capstoneModalOpen && (
        <div
          className="modal-overlay"
          onClick={() => setCapstoneModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="capstone-modal-title"
        >
          <div className="modal-dialog modal-wide surface-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setCapstoneModalOpen(false)}
              aria-label="Close Capstone case study"
            >
              <X size={20} />
            </button>
            <div className="modal-eyebrow-row">
              <span className="mono-badge">M.SC. CAPSTONE · BUP</span>
              <span className="muted-meta">{capstoneProject.badge}</span>
            </div>
            <h2 id="capstone-modal-title">{capstoneProject.title}</h2>
            <p className="modal-lead">{capstoneProject.subtitle}</p>

            <button
              type="button"
              className="arch-preview modal-arch"
              onClick={() => setLightboxOpen(true)}
            >
              <img
                src={capstoneArchitecture}
                alt="Capstone Adaptive Security Framework Architecture"
              />
              <span className="arch-zoom-hint">
                <ZoomIn size={15} /> Open full-resolution diagram
              </span>
            </button>

            <h3 className="modal-subhead">Gemini AI Triage Sample Findings (DefectDojo Synced)</h3>
            <div className="ai-grid">
              {capstoneProject.aiSampleFindings.map((finding) => (
                <div className="ai-card" key={finding.id}>
                  <div className="ai-card-head">
                    <strong>{finding.id}: {finding.title}</strong>
                    <span className={finding.severity === 'High' ? 'sev-pill high' : 'sev-pill medium'}>
                      {finding.severity}
                    </span>
                  </div>
                  <p><strong>Verdict:</strong> {finding.verdict}</p>
                  <p><strong>Mitigation:</strong> {finding.mitigation}</p>
                </div>
              ))}
            </div>

            <div className="outcome-box">
              <strong>Engineering Highlight:</strong> Solved DefectDojo XML import rejection (HTTP 400) by inserting a dedicated n8n transformation node to assign <code>zap_report.xml</code> and <code>text/xml</code> MIME metadata, enabling end-to-end closed-loop re-scanning with <code>executeOnce: true</code>.
            </div>
            <p className="lab-disclaimer">{capstoneProject.note}</p>
          </div>
        </div>
      )}

      {/* ARTICLE MODAL */}
      {selectedArticle && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="modal-dialog surface-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
            >
              <X size={20} />
            </button>
            <div className="modal-eyebrow-row">
              <span className="mono-badge">{selectedArticle.category}</span>
              <span className="muted-meta">
                {selectedArticle.date} · {selectedArticle.readTime}
              </span>
            </div>
            <h2 id="article-modal-title">{selectedArticle.title}</h2>
            <div className="article-body">
              {selectedArticle.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="outcome-box">
              <strong>Key Takeaways</strong>
              <ul className="modal-list compact">
                {selectedArticle.takeaways.map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={15} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN ARCHITECTURE LIGHTBOX */}
      {lightboxOpen && (
        <div
          className="modal-overlay lightbox-overlay"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full-resolution Capstone architecture diagram"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close diagram preview"
          >
            <X size={24} />
          </button>
          <img
            className="lightbox-img"
            src={capstoneArchitecture}
            alt="Full-resolution Automated VAPT-Driven Adaptive Security Framework Architecture"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
}

export default App;
