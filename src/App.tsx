import { FormEvent, ReactNode, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronUp,
  Cloud,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Wifi,
  X,
} from 'lucide-react';
import hasibPhoto from './assets/hasib.jpeg';
import projectNetwork from './assets/project-network.svg';
import projectMail from './assets/project-mail.svg';
import projectErp from './assets/project-erp.svg';
import projectDataCenter from './assets/project-datacenter.svg';
import projectOutlet from './assets/project-outlet.svg';
import projectSecurity from './assets/project-security.svg';
import blogNetwork from './assets/blog-network.svg';
import blogCloud from './assets/blog-cloud.svg';
import blogSecurity from './assets/blog-security.svg';

type Service = {
  title: string;
  text: string;
  icon: ReactNode;
};

type Project = {
  category: string;
  title: string;
  description: string;
  image: string;
  stack: string[];
};

type BlogPost = {
  category: string;
  title: string;
  read: string;
  image: string;
  link: string;
};

type TimelineItem = {
  period: string;
  title: string;
  organization: string;
  description: string;
  badge?: string;
};

type ContactForm = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const profile = {
  name: 'Md Hasibul Islam',
  role: 'Network & Server Administrator',
  location: 'Adabor, Dhaka, Bangladesh',
  phone: '+8801953444067',
  email: 'hasib.it.bd@gmail.com',
  linkedin: 'https://linkedin.com/in/hasibit',
  github: 'https://github.com/hasib-it',
  cv: '/Md_Hasibul_Islam_CV.pdf',
};

const navLinks = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['Portfolio', '#portfolio'],
  ['Resume', '#resume'],
  ['Skills', '#skills'],
  ['Pricing', '#pricing'],
  ['Blog', '#blog'],
  ['Contact', '#contact'],
];

const services: Service[] = [
  {
    title: 'Network Administration',
    text: 'Stable routing, switching, VLAN, Wi-Fi, branch connectivity and bandwidth control for office and retail environments.',
    icon: <Wifi />,
  },
  {
    title: 'Server Administration',
    text: 'Active Directory, DNS, DHCP, Group Policy, corporate email, virtualization and server health management.',
    icon: <Server />,
  },
  {
    title: 'Cloud Infrastructure',
    text: 'AWS and Microsoft Azure resources configured for scalable, secure and highly available services.',
    icon: <Cloud />,
  },
  {
    title: 'Firewall & IT Security',
    text: 'Firewall rules, access control, XDR mindset, secure operations and documentation for reliable protection.',
    icon: <ShieldCheck />,
  },
  {
    title: 'Data Center Operations',
    text: 'Virtualization, storage, Dell/ASUS servers, migration support and technical documentation.',
    icon: <Database />,
  },
  {
    title: 'IT Support & Service Desk',
    text: 'User support, printers, POS, IP phones, CCTV, end-user devices and day-to-day IT service delivery.',
    icon: <Briefcase />,
  },
];

const projects: Project[] = [
  {
    category: 'Network',
    title: 'Network Migration – Agora Limited',
    description:
      'Migrated network from parent group dependency to an independent infrastructure with routers, switches, VLAN and firewall policies.',
    image: projectNetwork,
    stack: ['MikroTik', 'VLAN', 'Firewall', 'Branch Link'],
  },
  {
    category: 'Email',
    title: 'Mail System Migration',
    description:
      'Led corporate email migration including accounts, distribution groups, DNS/MX updates and user support before and after go-live.',
    image: projectMail,
    stack: ['DNS', 'MX Record', 'Email Admin', 'User Migration'],
  },
  {
    category: 'ERP',
    title: 'ERP System Migration',
    description:
      'Supported ERP migration for inventory, sales and finance operations with data migration and end-to-end testing.',
    image: projectErp,
    stack: ['ERP', 'Data Migration', 'Testing', 'Go-live'],
  },
  {
    category: 'Data Center',
    title: 'Data Center Migration',
    description:
      'Assisted with core server, storage and virtualization migration while keeping documentation updated.',
    image: projectDataCenter,
    stack: ['VMware', 'Hyper-V', 'Storage', 'Documentation'],
  },
  {
    category: 'Retail IT',
    title: 'New Outlet Opening',
    description:
      'Planned and deployed network, POS, CCTV and security infrastructure for new retail outlet launches.',
    image: projectOutlet,
    stack: ['POS', 'CCTV', 'Procurement', 'Vendor'],
  },
  {
    category: 'Security',
    title: 'CCTV & Store IT Operations',
    description:
      'Supported large-scale surveillance and store IT operations for reliable daily business continuity.',
    image: projectSecurity,
    stack: ['800+ CCTV', 'IP Phone', 'Printer', 'Scale'],
  },
  // New Pro-Level Projects
  {
    category: 'Cloud',
    title: 'On-Premise to Cloud Migration',
    description:
      'Successfully migrated critical on-premise servers and workloads to AWS, improving scalability, disaster recovery, and reducing infrastructure cost.',
    image: projectDataCenter,
    stack: ['AWS', 'EC2', 'Migration', 'Cost Optimization'],
  },
  {
    category: 'Migration',
    title: 'Enterprise Data Center Migration',
    description:
      'Led end-to-end migration of core data center infrastructure including servers, storage, and virtualization platforms with zero critical downtime.',
    image: projectDataCenter,
    stack: ['VMware', 'Storage', 'Hyper-V', 'Planning'],
  },
  {
    category: 'Security',
    title: 'FortiGate Firewall & WAF Implementation',
    description:
      'Designed and implemented enterprise-grade security using FortiGate firewalls, Cortex XDR, and OPNsense WAF to strengthen network protection and visibility.',
    image: projectSecurity,
    stack: ['FortiGate', 'Cortex XDR', 'WAF', 'Zero Trust'],
  },
];

const experience: TimelineItem[] = [
  {
    period: 'Aug 2024 – Present',
    title: 'IT Officer',
    organization: 'Agora Limited (Rahimafrooz Group)',
    description:
      'Managing network infrastructure, AD, DNS, DHCP, Group Policy, data center systems, MikroTik routers, Wi-Fi, cloud resources and corporate email.',
    badge: 'Current',
  },
  {
    period: 'Sep 2021 – Sep 2024',
    title: 'IT Supervisor',
    organization: 'Agora Limited (Rahimafrooz Group)',
    description:
      'Managed enterprise IT support, procurement, vendor negotiation, budgeting, outlet IT implementation and CCTV operations.',
  },
  {
    period: 'Jun 2018 – Apr 2019',
    title: 'IT Support Technician',
    organization: 'Sokal Computer',
    description:
      'Provided desktop, laptop, OS, application, network, printer and routine maintenance support for users and small business clients.',
  },
];

const education: TimelineItem[] = [
  {
    period: 'Jan 2026 – Jan 2028',
    title: 'M.Sc. in Cyber Security',
    organization: 'Bangladesh University of Professionals (BUP)',
    description: 'Running postgraduate study focused on cyber security and secure infrastructure practices.',
    badge: 'Running',
  },
  {
    period: 'Jan 2019 – Nov 2022',
    title: 'B.Sc. in Computer Science and Engineering',
    organization: 'National University, Bangladesh',
    description: 'Completed undergraduate study in computer science and engineering with CGPA 3.01.',
  },
  {
    period: 'Jan 2016 – May 2018',
    title: 'Higher Secondary Certificate, Science',
    organization: 'Satkhira Govt College',
    description: 'Completed HSC in science with GPA 4.25.',
  },
];

const certifications = [
  'AWS Certified Solutions Architect – Associate',
  'Cisco Certified Network Associate (CCNA)',
  'MTCNA – MikroTik Certified Network Associate',
  'Microsoft 365 Administration',
  'Server Administration',
  'Red Hat Enterprise Linux Fundamentals',
  'GitHub Foundation Certified',
  'Ethical Hacker (Cisco)',
];

const skills = [
  ['Network Administration', 94],
  ['Server Administration', 90],
  ['MikroTik & Firewall', 88],
  ['VMware / Hyper-V', 84],
  ['AWS / Azure Cloud', 80],
  ['IT Support & Service Desk', 95],
];

const tools = ['AWS', 'Azure', 'Cisco', 'MikroTik', 'VMware', 'Hyper-V', 'Microsoft 365', 'Linux', 'Docker', 'Active Directory'];

const plans = [
  {
    name: 'Consultation',
    price: '$30',
    subtitle: 'Remote IT guidance',
    features: ['Infrastructure review', 'Network troubleshooting', 'Security checklist', 'Written action plan'],
  },
  {
    name: 'Standard',
    price: '$150',
    subtitle: 'Setup or small project',
    featured: true,
    features: ['Router/firewall setup', 'Wi-Fi optimization', 'Server basic setup', 'Documentation included'],
  },
  {
    name: 'Premium',
    price: 'Custom',
    subtitle: 'Business infrastructure',
    features: ['Migration planning', 'Cloud/server support', 'Vendor coordination', 'Priority maintenance'],
  },
];

const blogPosts: BlogPost[] = [
  {
    category: 'NETWORK',
    title: 'How to Plan a Stable Branch Network for Retail Operations',
    read: '4 min read',
    image: blogNetwork,
    link: '#', // Now opens modal instead of external link
  },
  {
    category: 'CLOUD',
    title: 'Simple Cloud Practices to Keep Small Business Services Available',
    read: '5 min read',
    image: blogCloud,
    link: '#',
  },
  {
    category: 'SECURITY',
    title: 'Firewall, Documentation and Monitoring: The Daily IT Checklist',
    read: '3 min read',
    image: blogSecurity,
    link: '#',
  },
];

// Full blog content for modal
const blogContents: Record<string, { content: string; category: string; read: string }> = {
  'How to Plan a Stable Branch Network for Retail Operations': {
    category: 'NETWORK',
    read: '4 min read',
    content: `I’ve spent years building and maintaining networks for retail chains, and one thing I’ve learned the hard way is this: a “working” network and a “reliable” network are two very different things.

When you have 30, 50, or even 100+ outlets, small issues compound quickly. A flaky connection at one store doesn’t just annoy staff — it can stop sales, frustrate customers, and create reporting nightmares at head office.

Here’s how I approach building branch networks that actually stay stable.

Most people start by picking routers and switches. I start by understanding traffic flow. In retail, not all data is equal. POS transactions, CCTV feeds, staff devices, and guest Wi-Fi all behave differently and have different priorities. Treating them the same is usually where problems begin.

I almost always use VLANs to separate traffic. It’s not just about security — it’s about control. When something goes wrong (and it will), being able to isolate the problem quickly saves hours of troubleshooting.

For connectivity, I’ve moved away from relying on a single ISP at branches. Even good providers have bad days. Having a secondary link with proper failover has saved us more times than I can count, especially during peak sales periods.

Monitoring is another area most people underinvest in. You can’t manage what you can’t see. I set up centralized visibility so I know about issues before store managers call me. That single change reduced our mean time to resolution dramatically.

At the end of the day, a good branch network isn’t about having the most expensive gear. It’s about thoughtful design, clear segmentation, and the discipline to monitor and maintain it consistently.`,
  },

  'Simple Cloud Practices to Keep Small Business Services Available': {
    category: 'CLOUD',
    read: '5 min read',
    content: `Cloud adoption has become very common, but I still see many businesses struggling with downtime, unexpected costs, or systems that feel slower than their old on-premise setup.

The truth is, moving to the cloud doesn’t automatically make things better. How you use it matters much more than where you host it.

For most small and mid-sized businesses, I usually recommend keeping things relatively simple. You don’t need multi-region active-active setups or complex orchestration tools in the beginning. What you do need is basic resilience — running your workload across at least two availability zones, proper health checks, and the ability to scale when needed.

One mistake I see often is trying to manage everything manually. Using managed services (like managed databases or object storage) removes a lot of operational burden and usually improves reliability at the same time.

Backups are another area where people get overconfident. Having backups is one thing. Knowing they actually work when you need them is another. I’ve seen teams discover during an incident that their backup process had been failing silently for months.

Monitoring and cost control also go hand in hand. It’s very easy to lose visibility of what’s running and how much it’s costing. Setting up basic alerts for both performance and spending has saved more than one client from unpleasant surprises.

At the end of the day, reliable cloud infrastructure comes down to discipline more than complexity. Start simple, monitor everything, and improve gradually.`,
  },

  'Firewall, Documentation and Monitoring: The Daily IT Checklist': {
    category: 'SECURITY',
    read: '3 min read',
    content: `After managing IT infrastructure for retail and enterprise environments for years, I’ve come to believe that consistency matters more than almost anything else.

The teams that have the fewest major incidents aren’t necessarily the ones with the most advanced tools. They’re usually the ones who do the basics well, every single day.

I’ve developed a simple daily rhythm that helps catch problems early. It doesn’t take more than 15–20 minutes, but it dramatically reduces firefighting later.

Every morning I quickly review what happened overnight — alerts, backup status, and any unusual activity. Then I take a quick look at our critical systems and firewall logs. These small checks have helped me spot issues before they turned into outages more times than I can remember.

Documentation is another habit I’ve become strict about. When you make a change and don’t write it down, you’re creating future problems for yourself or someone else. I’ve seen too many situations where someone spent hours troubleshooting something that was documented somewhere — just not where anyone looked.

At the end of the day, I spend a few minutes reviewing security-related logs and noting anything worth remembering. It’s not glamorous work, but it builds real operational stability over time.

The biggest lesson I’ve learned is this: in IT, small consistent actions almost always beat occasional heroic efforts.`,
  },
};

const initialForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

// Web3Forms Access Key (from .env)
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '21ee41d3-2209-4d9e-8d2d-0b2f67716b4e';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusText, setStatusText] = useState('');
  const [selectedBlog, setSelectedBlog] = useState<string | null>(null); // For blog modal
  const [activeFilter, setActiveFilter] = useState<'All' | 'Network' | 'Cloud' | 'Migration' | 'Security'>('All');
  const [activeResumeTab, setActiveResumeTab] = useState<'Experience' | 'Education' | 'Certifications'>('Experience');

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
          // Optional: Add honeypot for spam protection
          botcheck: '', // Leave empty - Web3Forms uses this as honeypot
        }),
      });

      const result = await response.json();

      if (result.success) {
        setForm(initialForm);
        setStatus('success');
        setStatusText('Thank you! Your message has been sent successfully.');
      } else {
        console.error('Web3Forms error:', result);
        setStatus('error');
        setStatusText(result.message || 'Something went wrong. Please try again later.');
      }
    } catch (error) {
      console.error('Form submission failed:', error);
      setStatus('error');
      setStatusText('Network error. Please check your internet connection and try again.');
    }
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Go to home">
          <img src={hasibPhoto} alt="Md Hasibul Islam" />
          <span>HASIB</span>
        </a>

        <nav className={menuOpen ? 'nav active' : 'nav'} aria-label="Main navigation">
          {navLinks.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-soft" href={profile.cv} download>
            <Download size={18} /> CV
          </a>
          <button className="menu-btn" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-content reveal">
            <p className="eyebrow">WELCOME TO MY WORLD</p>
            <h1>
              Hi, I’m <span>{profile.name}</span>
            </h1>
            <h2>
              a <span className="typewriter">IT Infrastructure Specialist.</span>
            </h2>
            <p className="hero-text">
              Network and Server Administrator with hands-on experience in IT infrastructure, data center
              operations, network security, cloud technologies and large-scale system migrations.
            </p>

            <div className="hero-buttons">
              <a className="btn btn-primary" href="#contact">
                Hire Me <ArrowUpRight size={18} />
              </a>
              <a className="btn btn-ghost" href={profile.cv} download>
                Download Resume <Download size={18} />
              </a>
            </div>

            <div className="social-row">
              <span>Find with me</span>
              <div>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <Linkedin />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <Github />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Send email">
                  <Mail />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap reveal delay-1">
            <div className="hero-card-bg" />
            <img className="hero-image" src={hasibPhoto} alt="Md Hasibul Islam professional portrait" />
          </div>
        </section>

        <section id="features" className="section-pad section-line">
          <SectionTitle eyebrow="FEATURES" title="What I Do" align="left" />
          <div className="grid cards-grid">
            {services.map((item) => (
              <article className="neo-card service-card" key={item.title}>
                <div className="icon-box">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="portfolio" className="section-pad section-line">
          <SectionTitle eyebrow="VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK" title="My Portfolio" />
          <div className="portfolio-filter" aria-label="Portfolio categories">
            {(['All', 'Network', 'Cloud', 'Migration', 'Security'] as const).map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === 'All' ? 'All Projects' : filter}
              </button>
            ))}
          </div>
          <div className="grid portfolio-grid">
            {projects
              .filter((project) =>
                activeFilter === 'All' ? true : project.category === activeFilter
              )
              .map((project) => (
              <article className="neo-card project-card" key={project.title}>
                <div className="project-thumb">
                  <img src={project.image} alt={`${project.title} thumbnail`} loading="lazy" />
                  <div className="project-thumb-overlay">
                    <span>{project.category}</span>
                    <ExternalLink />
                  </div>
                </div>
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>Professional Project</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((tag) => (
                    <small key={tag}>{tag}</small>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="resume" className="section-pad section-line">
          <SectionTitle eyebrow="PROFESSIONAL JOURNEY" title="My Resume" />
          <div className="resume-tabs">
            <a href="#experience" className={activeResumeTab === 'Experience' ? 'active' : ''} onClick={() => setActiveResumeTab('Experience')}>
              Experience
            </a>
            <a href="#education" className={activeResumeTab === 'Education' ? 'active' : ''} onClick={() => setActiveResumeTab('Education')}>
              Education
            </a>
            <a href="#certifications" className={activeResumeTab === 'Certifications' ? 'active' : ''} onClick={() => setActiveResumeTab('Certifications')}>
              Certifications
            </a>
          </div>

          {/* All content visible - Tabs work as anchor navigation */}
          <div className="resume-layout">
            <div id="experience">
              <Timeline title="Job Experience" icon={<Briefcase />} items={experience} />
            </div>
            <div id="education">
              <Timeline title="Education Quality" icon={<GraduationCap />} items={education} />
            </div>
          </div>

          <div id="certifications" className="neo-card cert-card" style={{ marginTop: '24px' }}>
            <div className="section-mini-title">
              <Award /> Certifications
            </div>
            <div className="cert-list">
              {certifications.map((cert) => (
                <span key={cert}>
                  <Check size={16} /> {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad section-line">
          <div className="skills-layout">
            <div>
              <SectionTitle eyebrow="CORE COMPETENCIES" title="Professional Skills" align="left" />
              <div className="skill-list">
                {skills.map(([name, value]) => (
                  <div className="skill" key={name}>
                    <div>
                      <span>{name}</span>
                      <strong>{value}%</strong>
                    </div>
                    <div className="skill-track">
                      <span style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="clients" className="section-pad section-line">
          <SectionTitle eyebrow="TECHNOLOGY STACK" title="Tools & Platforms" align="left" />
          <div className="tools-grid">
            {tools.map((tool) => (
              <div className="neo-card tool-card" key={tool}>
                {tool}
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="section-pad section-line pricing-section">
          <SectionTitle eyebrow="PRICING" title="Service Packages" align="left" />
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={plan.featured ? 'neo-card plan-card featured' : 'neo-card plan-card'} key={plan.name}>
                {plan.featured && <span className="recommended">Recommended</span>}
                <h3>{plan.name}</h3>
                <div className="price-row">
                  <p>{plan.subtitle}</p>
                  <strong>{plan.price}</strong>
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} /> {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn-soft full-btn">
                  Start Project
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="blog" className="section-pad section-line">
          <SectionTitle eyebrow="VISIT MY BLOG AND KEEP YOUR FEEDBACK" title="My Blog" />
          <div className="grid blog-grid">
            {blogPosts.map((post) => (
              <button
                key={post.title}
                className="neo-card blog-card"
                onClick={() => setSelectedBlog(post.title)}
                style={{ textAlign: 'left', width: '100%', border: 'none', cursor: 'pointer' }}
              >
                <div className="blog-thumb">
                  <img src={post.image} alt={`${post.title} blog thumbnail`} loading="lazy" />
                </div>
                <div className="project-meta">
                  <span>{post.category}</span>
                  <span>{post.read}</span>
                </div>
                <h3>{post.title}</h3>
              </button>
            ))}
          </div>
        </section>

        <section id="contact" className="section-pad section-line contact-section">
          <SectionTitle eyebrow="CONTACT" title="Contact With Me" />
          <div className="contact-layout">
            <aside className="neo-card contact-card">
              <img src={hasibPhoto} alt="Md Hasibul Islam" />
              <h3>{profile.name}</h3>
              <p className="role">{profile.role}</p>
              <p>
                I am available for freelance work, infrastructure support, network setup, server administration
                and IT consultation.
              </p>
              <div className="contact-info">
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                  <Phone size={18} /> {profile.phone}
                </a>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} /> {profile.email}
                </a>
                <span>
                  <MapPin size={18} /> {profile.location}
                </span>
              </div>
              <div className="social-row compact">
                <div>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                    <Linkedin />
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <Github />
                  </a>
                </div>
              </div>
            </aside>

            <form className="neo-card contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Your Name
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    required
                    minLength={2}
                  />
                </label>
                <label>
                  Phone Number
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    placeholder="Optional"
                  />
                </label>
              </div>
              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  required
                />
              </label>
              <label>
                Subject
                <input
                  type="text"
                  value={form.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                  required
                  minLength={3}
                />
              </label>
              <label>
                Your Message
                <textarea
                  rows={7}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  required
                  minLength={10}
                />
              </label>

              {/* Honeypot field for spam protection (Web3Forms) - keep this hidden */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <button className="btn btn-primary submit-btn" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? <Loader2 className="spin" size={18} /> : <Send size={18} />}
                Send Message
              </button>
              {statusText && <p className={`form-status ${status}`}>{statusText}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <img src={hasibPhoto} alt="Md Hasibul Islam" />
          <span>HASIB</span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </footer>

      {/* Blog Modal */}
      {selectedBlog && blogContents[selectedBlog] && (
        <div
          className="blog-modal-overlay"
          onClick={() => setSelectedBlog(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            className="neo-card blog-modal"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '820px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '40px',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setSelectedBlog(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '24px',
                background: 'none',
                border: 'none',
                fontSize: '28px',
                cursor: 'pointer',
                color: '#666',
              }}
            >
              ×
            </button>

            <div style={{ marginBottom: '20px' }}>
              <span style={{
                background: 'var(--accent)',
                color: 'white',
                padding: '4px 14px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.5px'
              }}>
                {blogContents[selectedBlog].category}
              </span>
              <span style={{ marginLeft: '12px', color: '#666', fontSize: '0.9rem' }}>
                {blogContents[selectedBlog].read}
              </span>
            </div>

            <h2 style={{ marginBottom: '24px', fontSize: '1.85rem', lineHeight: '1.3' }}>
              {selectedBlog}
            </h2>

            <div style={{ lineHeight: '1.75', color: '#333', whiteSpace: 'pre-line' }}>
              {blogContents[selectedBlog].content}
            </div>

            <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #eee' }}>
              <button
                onClick={() => setSelectedBlog(null)}
                className="btn btn-soft"
                style={{ width: '100%' }}
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

      <a className="scroll-top" href="#home" aria-label="Back to top">
        <ChevronUp />
      </a>
    </>
  );
}

function SectionTitle({ eyebrow, title, align = 'center' }: { eyebrow: string; title: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-title ${align === 'left' ? 'align-left' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

function Timeline({ title, icon, items }: { title: string; icon: ReactNode; items: TimelineItem[] }) {
  return (
    <div className="timeline-column">
      <div className="timeline-head">
        {icon}
        <h3>{title}</h3>
      </div>
      <div className="timeline">
        {items.map((item) => (
          <article className="neo-card timeline-item" key={`${item.title}-${item.period}`}>
            <div className="timeline-dot" />
            <p className="period">{item.period}</p>
            <div className="timeline-title-row">
              <h4>{item.title}</h4>
              {item.badge && <span>{item.badge}</span>}
            </div>
            <p className="organization">{item.organization}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default App;
