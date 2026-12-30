export type FocusArea = {
  id: string;
  title: string;
  text: string;
  tags: string[];
  icon: 'shield' | 'radar' | 'firewall' | 'server' | 'cloud' | 'sparkles';
};

export type ProjectCategory = 'SOC & SIEM' | 'Network & Firewall' | 'Infrastructure & Cloud';

export type ProjectItem = {
  id: string;
  category: ProjectCategory;
  org: string;
  title: string;
  summary: string;
  overview: string;
  highlights: string[];
  outcome: string;
  stack: string[];
  accent: 'cyan' | 'emerald' | 'blue' | 'violet' | 'amber' | 'rose';
  icon: 'soc' | 'network' | 'firewall' | 'cloud' | 'datacenter' | 'retail';
};

export type TimelineItem = {
  period: string;
  title: string;
  organization: string;
  location?: string;
  badge?: string;
  bullets?: string[];
  description?: string;
};

export type SkillGroup = {
  title: string;
  subtitle: string;
  items: string[];
};

export type CertLogoId = 'cysa' | 'thm' | 'cllmse' | 'aws' | 'ccna' | 'mtcna' | 'github';

export type CertificationItem = {
  id: CertLogoId;
  title: string;
  issuer: string;
  category: string;
  highlight?: boolean;
};

export type ArticleItem = {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
};

export const profile = {
  name: 'Md Hasibul Islam',
  monogram: 'HASIB',
  headline: 'SOC Analyst & Network Security Engineer',
  roles: [
    'SOC Analyst',
    'Network & InfoSec Engineer',
    'SIEM & Threat Detection Specialist',
  ],
  statusText: 'SecuWall Technologies · Dhaka, BD',
  location: 'Dhaka, Bangladesh',
  phone: '+880 1953-444067',
  phoneHref: 'tel:+8801953444067',
  email: 'hasib.it.bd@gmail.com',
  linkedin: 'https://linkedin.com/in/hasibit',
  github: 'https://github.com/hasib-it',
  tryhackme: 'https://tryhackme.com/p/hasib.it.bd',
  cv: '/Md_Hasibul_Islam_CV.pdf',
  summary:
    'Security professional with 5+ years of experience spanning security monitoring, network security, and enterprise IT operations. I use Elastic SIEM to triage alerts, correlate log data, investigate suspicious activity, and track remediation through to closure. Backed by hands-on infrastructure expertise across Active Directory, Windows, Linux, FortiGate, MikroTik, AWS, Azure, and Microsoft 365 supporting ~700 users.',
};

export const heroStats = [
  { value: '5+ Years', label: 'Security & Enterprise IT' },
  { value: 'Top 3%', label: 'TryHackMe Global · Sapphire' },
  { value: '~700 Users', label: 'Multi-Site Retail Operations' },
  { value: '7 Certs', label: 'CySA+ · AWS SAA · CCNA · CLLMSE' },
];

export const focusAreas: FocusArea[] = [
  {
    id: 'siem',
    title: 'SIEM & Security Operations',
    text: 'Elastic SIEM & ELK Stack monitoring, Wazuh familiarity, alert triage and escalation, log analysis, threat detection, and operational security reporting.',
    tags: ['Elastic SIEM', 'ELK Stack', 'Wazuh', 'Alert Triage'],
    icon: 'radar',
  },
  {
    id: 'ir',
    title: 'Incident Investigation & Response',
    text: 'Log correlation across network and endpoint sources, findings documentation, escalation workflows, and remediation tracking through to closure.',
    tags: ['MITRE ATT&CK', 'Kill Chain', 'Log Correlation', 'SOPs'],
    icon: 'shield',
  },
  {
    id: 'firewall',
    title: 'Firewall & Network Defense',
    text: 'FortiGate and MikroTik policy reviews, rule management, VLAN segmentation, VPN, web filtering, traffic monitoring, and connectivity troubleshooting.',
    tags: ['FortiGate', 'MikroTik', 'VLANs', 'VPN'],
    icon: 'firewall',
  },
  {
    id: 'systems',
    title: 'Systems, Identity & Hardening',
    text: 'Windows Server and Linux administration, Active Directory, Group Policy, centralized LDAP authentication, IAM, server hardening, patching, and DR.',
    tags: ['Active Directory', 'LDAP', 'Linux', 'Windows Server'],
    icon: 'server',
  },
  {
    id: 'cloud',
    title: 'Cloud & Virtualization',
    text: 'AWS and Microsoft Azure resource management, Microsoft 365 security controls, Hyper-V and VMware virtualization, and Docker lab deployments.',
    tags: ['AWS', 'Azure', 'Microsoft 365', 'Hyper-V / VMware'],
    icon: 'cloud',
  },
  {
    id: 'ai-sec',
    title: 'AI & LLM Security',
    text: 'Certified LLM Security Expert (CLLMSE) focused on prompt injection risks, OWASP Top 10 for LLM Applications, and AI-assisted SOC triage workflows.',
    tags: ['LLM Security', 'Prompt Injection', 'OWASP LLM Top 10'],
    icon: 'sparkles',
  },
];

export const capstoneProject = {
  eyebrow: 'FEATURED M.SC. CAPSTONE PROJECT · BUP',
  title: 'Automated VAPT-Driven Adaptive Security Framework',
  subtitle:
    'A closed-loop M.Sc. research lab combining 3-zone network isolation, inline IPS/WAF defense, Elastic SIEM telemetry, a 16-node n8n SOAR pipeline, Google Gemini AI triage, headless OWASP ZAP re-scanning, and DefectDojo tracking.',
  badge: 'M.Sc. Research Lab · Phase 1–6 Verified',
  kpis: [
    { value: '346,789', label: 'SIEM Telemetry Logs', sub: 'Elastic Cluster GREEN' },
    { value: '1,176', label: 'Active SIEM Alerts', sub: '5 Detection Rules' },
    { value: '86', label: 'DefectDojo Findings', sub: '68 Active · 9 Synced Tests' },
    { value: '16 Nodes', label: 'n8n SOAR + Gemini AI', sub: 'Closed-Loop ZAP Re-Scan' },
  ],
  severityBreakdown: [
    { label: 'Critical', count: 1, active: 1, color: '#ef4444' },
    { label: 'High', count: 25, active: 25, color: '#f59e0b' },
    { label: 'Medium', count: 33, active: 26, color: '#06b6d4' },
    { label: 'Low', count: 12, active: 8, color: '#10b981' },
    { label: 'Info', count: 15, active: 8, color: '#64748b' },
  ],
  siemRules: [
    { name: 'capstone-modsec-waf-block', layer: 'Layer-7 WAF', count: 809, pct: 68.8, color: '#06b6d4' },
    { name: 'capstone-suricata-ips-alert', layer: 'Perimeter IPS', count: 262, pct: 22.3, color: '#10b981' },
    { name: 'capstone-dmz-lateral-block', layer: 'DMZ Isolation', count: 66, pct: 5.6, color: '#f59e0b' },
    { name: 'capstone-apache-http-burst', layer: '4xx/5xx Burst', count: 33, pct: 2.8, color: '#8b5cf6' },
    { name: 'capstone-attacker-mgmt-block', layer: 'Critical Zone', count: 6, pct: 0.5, color: '#ef4444' },
  ],
  zones: [
    {
      name: 'Attacker Zone (PVN)',
      cidr: '10.10.30.0/24',
      detail: 'Kali Linux 2026.2 running controlled Nmap, Gobuster, and lateral-movement probes. Management LAN blocked by pfSense ACLs.',
    },
    {
      name: 'Perimeter Defense Layer',
      cidr: '192.168.100.90',
      detail: 'pfSense NGFW with 3-zone ACLs, inline Suricata IPS (drop mode with pass list), and Apache2 ModSecurity WAF with OWASP CRS.',
    },
    {
      name: 'DMZ Target App Server',
      cidr: '10.10.20.0/24',
      detail: 'OWASP Juice Shop (:3000) shielded behind ModSecurity reverse proxy — only 22/tcp and 80/tcp exposed.',
    },
    {
      name: 'MGMT / SOC & SOAR Stack',
      cidr: '192.168.100.92',
      detail: 'Elastic SIEM + Fleet Server (:8220), 16-node n8n SOAR (:5678), Gemini 3.5-flash-lite triage, headless OWASP ZAP (:8090), and DefectDojo (:8080).',
    },
  ],
  attackSimulation: [
    {
      tool: 'Nmap TCP SYN',
      command: 'nmap -sS -p- 10.10.20.10',
      result: 'Only 22/tcp & 80/tcp exposed; internal Juice Shop (:3000) completely shielded.',
      evidence: '12,178+ logs ingested in Elastic SIEM',
    },
    {
      tool: 'Gobuster (Default UA)',
      command: 'gobuster dir -u http://10.10.20.10 -w common.txt',
      result: 'Scanner signature caught immediately by ModSecurity WAF — HTTP 403 Blocked.',
      evidence: 'capstone-modsec-waf-block',
    },
    {
      tool: 'Gobuster (Tuned UA)',
      command: '-a "Mozilla/5.0" -b 403,404 --exclude-length 9984',
      result: 'SPA wildcard filtered; burst anomalies surfaced endpoints (/ftp, /api, /promotion).',
      evidence: 'capstone-apache-http-burst',
    },
    {
      tool: 'Lateral SIEM Probe',
      command: 'curl -I -m 3 http://192.168.100.92:5601',
      result: 'Blocked by pfSense em2 zone isolation ACL (Connection timeout at 3001 ms).',
      evidence: 'capstone-attacker-mgmt-block',
    },
  ],
  aiSampleFindings: [
    {
      id: 'Finding #111',
      title: 'ModSecurity WAF Blocked Web Attack',
      severity: 'High',
      verdict: 'True Positive — automated SQLi / XSS attempt blocked inline by ModSecurity CRS.',
      mitigation: 'Do not whitelist. Keep OWASP CRS blocking rules active and rate-limit persistent attacker IPs at pfSense.',
    },
    {
      id: 'Finding #112',
      title: 'Repeated HTTP 4xx/5xx Attack Burst',
      severity: 'Medium',
      verdict: 'True Positive — aggressive automated content discovery / fuzzing scan detected.',
      mitigation: 'Apply CRS burst rate-limits (REQUEST-901) and keep Suricata rule 2018959 in Drop mode on pfSense.',
    },
  ],
  workflowSteps: [
    { step: '01', title: 'Multi-Layer Defense', text: 'pfSense ACLs, Suricata IPS, and ModSecurity WAF block attacks and ship real-time telemetry to Elastic SIEM.' },
    { step: '02', title: 'SIEM Polling & Dedup', text: 'n8n polls Elastic SIEM every 30 min (or via webhook/manual demo), normalizing and deduplicating top unique alerts.' },
    { step: '03', title: 'Gemini AI SOC Triage', text: 'REST API call drafts True Positive verdicts, attack impact, and CRS/Suricata mitigations logged into DefectDojo.' },
    { step: '04', title: 'ZAP Re-Scan & Report', text: 'After a human-in-the-loop gate, headless OWASP ZAP spiders and scans the DMZ, re-importing zap_report.xml to DefectDojo.' },
  ],
  stack: [
    'Elastic SIEM',
    'Elastic Fleet',
    'pfSense NGFW',
    'Suricata IPS',
    'ModSecurity WAF',
    'n8n SOAR (16 Nodes)',
    'Gemini AI API',
    'OWASP ZAP 2.17.1',
    'DefectDojo',
    'Kali Linux',
  ],
  note: 'Note: This is an M.Sc. academic research lab built on isolated virtual machines for defensive SOC automation study — distinct from commercial VAPT engagements.',
};

export const projects: ProjectItem[] = [
  {
    id: 'elastic-soc',
    category: 'SOC & SIEM',
    org: 'Air-Gapped Enterprise Environment',
    title: 'Elastic SOC Implementation',
    summary:
      'Delivered an Elastic-based Security Operations Center (SOC) in a fully air-gapped enterprise environment with centralized LDAP authentication.',
    overview:
      'Planned and deployed an on-premise, air-gapped Elastic SIEM platform to establish centralized security monitoring without external internet dependencies. Integrated directory-based authentication so analysts access dashboards and alerts through centrally managed permissions.',
    highlights: [
      'Deployed Elastic Stack components for centralized log collection, indexing, and real-time security monitoring.',
      'Integrated LDAP to provide centralized directory authentication and role-based access management across the SOC platform.',
      'Structured operational documentation to support smooth day-to-day triage and analyst handover.',
    ],
    outcome: 'Enabled reliable, isolated security visibility and unified identity governance for SOC operations.',
    stack: ['Elastic SIEM', 'ELK Stack', 'LDAP', 'RBAC', 'Air-Gapped SOC'],
    accent: 'cyan',
    icon: 'soc',
  },
  {
    id: 'agora-network-migration',
    category: 'Network & Firewall',
    org: 'Agora Limited',
    title: 'Independent Enterprise Network Migration',
    summary:
      'Migrated enterprise operations from parent-company infrastructure to an independent multi-site network with VLAN segmentation and firewall policies.',
    overview:
      'Transitioned head office and connected retail operations off shared parent-group infrastructure onto a standalone, cleanly segmented enterprise network designed for operational independence and branch stability.',
    highlights: [
      'Configured MikroTik routers, switching layers, branch links, and traffic-control rules across sites.',
      'Implemented VLAN segmentation to isolate POS, CCTV, staff, and guest traffic domains.',
      'Defined and verified firewall policies and access rules while minimizing operational downtime.',
    ],
    outcome: 'Delivered full network autonomy with improved fault isolation and easier troubleshooting across ~700 users.',
    stack: ['MikroTik', 'VLANs', 'Firewall Policies', 'Routing & Switching', 'Multi-Site'],
    accent: 'emerald',
    icon: 'network',
  },
  {
    id: 'firewall-secops',
    category: 'Network & Firewall',
    org: 'SecuWall Technologies & Enterprise Ops',
    title: 'Firewall Monitoring & Policy Operations',
    summary:
      'Ongoing FortiGate and MikroTik firewall event monitoring, rule reviews, access control, VPN support, and traffic troubleshooting.',
    overview:
      'Day-to-day perimeter security operations bridging active SOC alert triage in Elastic SIEM with firewall policy governance, web filtering, and access-control reviews.',
    highlights: [
      'Monitor FortiGate firewall events and traffic anomalies alongside correlated Elastic SIEM alerts.',
      'Support policy administration, periodic rule cleanups, VPN access, and web filtering controls.',
      'Document incident findings and operational security reports for stakeholder visibility and remediation tracking.',
    ],
    outcome: 'Maintains cleaner firewall rulebases and faster triage from perimeter event to documented closure.',
    stack: ['FortiGate', 'MikroTik', 'Elastic SIEM', 'VPN', 'Web Filtering'],
    accent: 'blue',
    icon: 'firewall',
  },
  {
    id: 'email-cloud-admin',
    category: 'Infrastructure & Cloud',
    org: 'Agora Limited',
    title: 'Corporate Email Migration & Cloud Ops',
    summary:
      'Led corporate email migration with DNS/MX cutover and maintained AWS, Microsoft Azure, and Microsoft 365 security controls.',
    overview:
      'Owned end-to-end corporate email migration planning, DNS/MX record updates, user permission governance, and ongoing cloud infrastructure administration across AWS, Azure, and Microsoft 365.',
    highlights: [
      'Executed DNS and MX record updates with pre- and post-migration user support for minimal business disruption.',
      'Administered user mailboxes, distribution groups, permissions, and Microsoft 365 security controls.',
      'Maintained AWS and Microsoft Azure workloads supporting everyday enterprise operations.',
    ],
    outcome: 'Smooth cutover for corporate users with centralized email security and structured cloud administration.',
    stack: ['Microsoft 365', 'DNS / MX', 'AWS', 'Microsoft Azure', 'IAM'],
    accent: 'violet',
    icon: 'cloud',
  },
  {
    id: 'datacenter-migration',
    category: 'Infrastructure & Cloud',
    org: 'Agora Limited',
    title: 'Data Center & Virtualization Migration',
    summary:
      'Supported physical server, storage, and virtualization migration across Dell, ASUS, and IBM hardware with updated SOP documentation.',
    overview:
      'Hands-on data center migration and core platform administration ensuring business-critical services stayed resilient across hardware refreshes and virtualization transitions.',
    highlights: [
      'Managed Dell, ASUS, and IBM servers along with storage arrays and Hyper-V virtualization hosts.',
      'Supported VMware/Hyper-V workload migration, server hardening, patching, and backup/DR readiness.',
      'Updated rack/network diagrams, server configuration records, and asset inventory documentation.',
    ],
    outcome: 'Protected uptime for core retail and head-office services with accurate post-migration documentation.',
    stack: ['Dell / IBM Servers', 'Hyper-V', 'VMware', 'Backup & DR', 'SOPs'],
    accent: 'amber',
    icon: 'datacenter',
  },
  {
    id: 'retail-outlet-cctv',
    category: 'Infrastructure & Cloud',
    org: 'Agora Limited',
    title: 'Multi-Outlet Rollouts & ~800 CCTV Ops',
    summary:
      'Led procurement and deployment of network, server, POS, IP phone, and ~800 CCTV surveillance operations across retail outlets.',
    overview:
      'Coordinated vendors, ISPs, and internal teams to roll out standardized IT and physical security infrastructure for multiple new retail outlet launches and daily multi-site operations.',
    highlights: [
      'Planned and deployed network gear, servers, POS devices, IP phones, printers, and CCTV per launch.',
      'Monitored ~800 CCTV cameras in coordination with security teams across outlets and facilities.',
      'Handled vendor/ISP coordination, escalation follow-up, and asset inventory tracking across ~700 users.',
    ],
    outcome: 'Repeatable outlet-launch blueprint ensuring reliable retail operations and continuous surveillance coverage.',
    stack: ['~800 CCTV', 'POS Systems', 'IP Phones', 'Vendor & ISP', 'Asset Inventory'],
    accent: 'rose',
    icon: 'retail',
  },
];

export const experience: TimelineItem[] = [
  {
    period: 'Oct 2026 – Present',
    badge: 'Current',
    title: 'Network and Information Security Engineer',
    organization: 'SecuWall Technologies Limited',
    location: 'Dhaka, Bangladesh',
    bullets: [
      'Review and prioritize security alerts in Elastic SIEM, assess suspicious activity, and escalate potential incidents per SOC procedures.',
      'Monitor security events and analyze log data continuously to maintain enterprise security visibility.',
      'Support incident investigations by correlating logs, documenting findings, and tracking remediation through to closure.',
      'Monitor FortiGate firewall events and traffic; support policy administration, rule reviews, access control, and troubleshooting.',
      'Prepare operational security reports keeping stakeholders informed of security events and infrastructure risks.',
    ],
  },
  {
    period: 'Sep 2021 – Sep 2026',
    title: 'IT Officer',
    organization: 'Agora Limited (Rahimafrooz Group)',
    location: 'Dhaka, Bangladesh',
    bullets: [
      'Supported SIEM monitoring, log analysis, incident investigation, escalation, and remediation follow-up.',
      'Configured and maintained MikroTik routers, firewall rules, VLAN segmentation, traffic controls, and access policies.',
      'Administered Active Directory, Group Policy, DNS, and DHCP for identity, endpoint, and access control.',
      'Maintained AWS and Microsoft Azure resources alongside Microsoft 365, corporate email, permissions, and security controls.',
      'Managed Dell, ASUS, and IBM servers, Hyper-V virtualization, and storage for business-critical availability.',
      'Supported ~700 users across head office, retail outlets, and data center (endpoints, POS, IP phones, printers) and ~800 CCTV cameras.',
      'Maintained SOPs, network diagrams, server configurations, asset inventory, and ISP/vendor coordination.',
    ],
  },
];

export const education: TimelineItem[] = [
  {
    period: '2025 – 2027',
    badge: 'In Progress',
    title: 'M.Sc. in Cyber Security',
    organization: 'Bangladesh University of Professionals (BUP)',
    description: 'Postgraduate research focused on defensive security operations, automated VAPT orchestration, and adaptive defense architectures.',
  },
  {
    period: '2019 – 2022',
    title: 'B.Sc. in Computer Science and Engineering',
    organization: 'National University, Bangladesh',
    description: 'CGPA: 3.01',
  },
  {
    period: '2018',
    title: 'Higher Secondary Certificate (HSC — Science)',
    organization: 'Satkhira Govt. College',
    description: 'GPA: 4.25',
  },
  {
    period: '2016',
    title: 'Secondary School Certificate (SSC — Science)',
    organization: 'Satkhira Govt. High School',
    description: 'GPA: 4.94',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'SIEM & Security Operations',
    subtitle: 'Daily detection, triage & reporting',
    items: [
      'Elastic SIEM',
      'ELK Stack (Elasticsearch, Logstash, Kibana)',
      'Wazuh',
      'Alert Triage & Escalation',
      'Log Analysis',
      'Threat Detection',
      'Incident Investigation & Response',
      'Remediation Tracking',
      'Security Reporting',
      'Air-Gapped SOC Deployment',
    ],
  },
  {
    title: 'Network & Firewall Security',
    subtitle: 'Perimeter controls & routing',
    items: [
      'FortiGate',
      'MikroTik',
      'Firewall Policies & Rules',
      'VPN',
      'VLANs',
      'Network Segmentation',
      'TCP/IP',
      'DNS & DHCP',
      'Routing & Switching',
      'Web Filtering',
      'Traffic Monitoring',
    ],
  },
  {
    title: 'Systems, Identity & Cloud',
    subtitle: 'Enterprise infrastructure core',
    items: [
      'Windows Server',
      'Linux',
      'Active Directory',
      'Group Policy',
      'LDAP',
      'IAM',
      'Server Hardening',
      'Patch Management',
      'Backup & Disaster Recovery',
      'AWS',
      'Microsoft Azure',
      'Microsoft 365 Security',
      'Docker',
      'Hyper-V',
      'VMware',
    ],
  },
  {
    title: 'Labs, Frameworks & AI Security',
    subtitle: 'Hands-on labs, CySA+, SOC L1 & CLLMSE',
    items: [
      'Wireshark',
      'Snort',
      'VirusTotal',
      'URLScan.io',
      'MITRE ATT&CK',
      'Cyber Kill Chain',
      'Phishing Analysis',
      'Windows Event Logs',
      'Sysmon',
      'Web Attack Monitoring',
      'Threat Intelligence',
      'Vulnerability Management',
      'LLM Security',
      'Prompt Injection',
      'OWASP Top 10 for LLM Apps',
    ],
  },
];

export const certifications: CertificationItem[] = [
  { id: 'cysa', title: 'CompTIA Cybersecurity Analyst (CySA+)', issuer: 'CompTIA', category: 'Defensive Security', highlight: true },
  { id: 'thm', title: 'SOC Level 1 Learning Path', issuer: 'TryHackMe', category: 'SOC Operations', highlight: true },
  { id: 'cllmse', title: 'Certified LLM Security Expert (CLLMSE)', issuer: 'AI Security Credential', category: 'AI & LLM Security', highlight: true },
  { id: 'aws', title: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', category: 'Cloud' },
  { id: 'ccna', title: 'Cisco Certified Network Associate (CCNA)', issuer: 'Cisco', category: 'Networking' },
  { id: 'mtcna', title: 'MikroTik Certified Network Associate (MTCNA)', issuer: 'MikroTik', category: 'Networking' },
  { id: 'github', title: 'GitHub Foundations Certification', issuer: 'GitHub', category: 'Platforms' },
];

export const tryHackMeSpotlight = {
  rank: 'Top 3%',
  league: 'Sapphire League',
  events: '2,000+ Learning Events (2026)',
  path: 'SOC Level 1 Completed',
  url: 'https://tryhackme.com/p/hasib.it.bd',
};

export const articles: ArticleItem[] = [
  {
    id: 'elastic-triage',
    category: 'SOC & SIEM',
    readTime: '5 min read',
    date: 'Dec 2026',
    title: 'Structured Elastic SIEM Alert Triage: From Raw Log to Closed Remediation',
    excerpt:
      'A practical analyst checklist for separating real threats from noise, correlating firewall and endpoint telemetry, and tracking fixes to closure.',
    paragraphs: [
      'Effective alert triage is less about rushing through a queue and more about following a repeatable investigative sequence. When Elastic SIEM flags suspicious activity, the first priority is validating context: which rule triggered, what source and destination IPs are involved, and whether the pattern repeats across adjacent log sources.',
      'Next comes correlation. Looking at a single WAF or firewall alert in isolation can hide a wider story. Checking surrounding HTTP response bursts, DNS queries, and authentication logs quickly separates a noisy benign scanner from a targeted reconnaissance or exploitation attempt.',
      'Finally, every confirmed finding needs crisp documentation: verdict (true or false positive), observed indicators, immediate containment action taken, and a tracked remediation step. An investigation is only finished when the underlying rule, block, or hardening change is verified closed.',
    ],
    takeaways: [
      'Validate rule logic, source/destination context, and repeat frequency before escalating.',
      'Correlate perimeter firewall/WAF events with identity and endpoint logs.',
      'Document concise verdicts, evidence, and closure verification for every ticket.',
    ],
  },
  {
    id: 'adaptive-soar',
    category: 'AI & SOAR',
    readTime: '5 min read',
    date: 'Dec 2026',
    title: 'Closed-Loop Adaptive Security with Elastic SIEM, n8n, Gemini AI & OWASP ZAP',
    excerpt:
      'Lessons learned building a 16-node M.Sc. Capstone orchestration workflow that turns raw SIEM alerts into AI-assisted triage and verified re-scans.',
    paragraphs: [
      'In traditional labs, detection and vulnerability testing live in separate silos: SIEM alerts fire in one dashboard while web scans sit unlinked in a spreadsheet. My M.Sc. Capstone framework connects those stages into a closed-loop workflow inside an isolated 3-zone virtual environment.',
      'Every 30 minutes (or on webhook trigger), n8n polls Elastic SIEM alerts, normalizes and deduplicates the highest-priority signals, and passes structured JSON context to Gemini AI to draft true-positive reasoning and ModSecurity CRS / Suricata IPS mitigation guidance. Those enriched findings sync directly to DefectDojo before pausing at a human-in-the-loop gate.',
      'Once approved, n8n triggers a headless OWASP ZAP spider and active scan against the DMZ target and re-imports the XML report into DefectDojo. One practical debugging takeaway: ZAP returns XML without a Content-Disposition filename header, so a dedicated n8n step sets zap_report.xml and text/xml before DefectDojo accepts the upload.',
    ],
    takeaways: [
      'Deduplicate alerts by ruleId::sourceIp before calling an LLM API to control noise and latency.',
      'Always keep a human-in-the-loop approval gate before automated active scans or policy changes.',
      'Use executeOnce on downstream scan/report nodes so batched alerts trigger one clean ZAP pass.',
    ],
  },
  {
    id: 'retail-network',
    category: 'NETWORK',
    readTime: '4 min read',
    date: 'Nov 2026',
    title: 'Designing Resilient, Segmented Multi-Site Retail Networks',
    excerpt:
      'Practical lessons from supporting ~700 users and retail outlets: separating POS, CCTV, staff, and guest traffic with VLANs, failover, and visibility.',
    paragraphs: [
      'A network that merely works is very different from one that stays reliable across dozens of retail branches. At multi-site scale, one unstable link can interrupt POS sales, disrupt CCTV monitoring, and flood support teams with reactive calls.',
      'Start with traffic flow before picking hardware. POS transactions, surveillance feeds, staff endpoints, and guest Wi-Fi each carry different risk and bandwidth profiles. Segmenting them with VLANs and explicit firewall rules improves both security posture and troubleshooting speed.',
      'Pair segmentation with dual-ISP failover at critical locations and centralized monitoring so drops appear on your screen before a store manager notices. Consistent documentation — IP plans, VLAN maps, and change logs — keeps multi-site growth manageable.',
    ],
    takeaways: [
      'Isolate POS, CCTV, staff, and guest networks with dedicated VLANs and firewall ACLs.',
      'Deploy dual-ISP failover for business-critical retail branches.',
      'Maintain live network diagrams, asset inventories, and change records.',
    ],
  },
  {
    id: 'llm-security-owasp',
    category: 'LLM SECURITY',
    readTime: '5 min read',
    date: 'Dec 2026',
    title: 'Prompt Injection & OWASP Top 10 for LLM Applications: A Defender’s Overview',
    excerpt:
      'Key security risks when integrating large language models into internal tools and SOC workflows — and practical guardrails inspired by CLLMSE.',
    paragraphs: [
      'As more teams integrate LLMs into helpdesks, internal search, and SOC triage pipelines, models introduce an unfamiliar attack surface: untrusted text can double as executable instruction. That is why prompt injection — both direct and indirect through logs, web pages, or emails — sits at the top of modern AI security concerns.',
      'In a SOC workflow, indirect prompt injection is especially important to anticipate. Attackers can embed misleading instructions inside HTTP user agents, URL parameters, or phishing payloads hoping an AI summarizer classifies malicious activity as benign or recommends unsafe allow-listing.',
      'Defense starts with treating LLM output as untrusted data. Enforce strict structured JSON schemas, apply least-privilege API permissions, keep sensitive secrets out of prompts, and require a human-in-the-loop review before any automated block, whitelist, or ticket closure executes.',
    ],
    takeaways: [
      'Treat logs, emails, and web payloads sent to an LLM as untrusted input that may carry indirect prompt injection.',
      'Never let an LLM execute privileged firewall, WAF, or IAM changes without validation and human approval.',
      'Apply least privilege, output schema validation, and secret redaction across every AI-assisted workflow.',
    ],
  },
  {
    id: 'firewall-hygiene',
    category: 'FIREWALL',
    readTime: '4 min read',
    date: 'Nov 2026',
    title: 'FortiGate & MikroTik Firewall Hygiene: Rule Reviews, Access Control & Logs',
    excerpt:
      'How regular policy audits, least-privilege ACLs, and centralized log visibility keep enterprise firewalls predictable and resilient.',
    paragraphs: [
      'Over time, almost every enterprise firewall accumulates temporary exceptions: a vendor rule left open after maintenance, an overly broad ANY-ANY policy added during troubleshooting, or legacy NAT rules pointing to retired servers. Those stale rules quietly widen the attack surface.',
      'A disciplined rule review checks three basics: does every rule have a clear owner and business justification, is source/destination/port scope as narrow as practical, and does it generate hit counts? Logging denied traffic at zone boundaries (especially between DMZ, user VLANs, and management networks) surfaces lateral movement probes immediately.',
      'Forwarding firewall events to a central SIEM like Elastic turns isolated block entries into actionable context, helping engineers spot repeated reconnaissance, policy misconfigurations, and unexpected outbound connections early.',
    ],
    takeaways: [
      'Review firewall policies on a recurring schedule to remove expired or overly broad rules.',
      'Enforce strict zone isolation so untrusted or DMZ hosts cannot reach management interfaces.',
      'Forward firewall and NAT logs into Elastic SIEM to correlate perimeter blocks with internal telemetry.',
    ],
  },
  {
    id: 'mitre-log-mapping',
    category: 'INCIDENT RESPONSE',
    readTime: '5 min read',
    date: 'Oct 2026',
    title: 'Mapping Phishing & Web Attack Logs to MITRE ATT&CK and Cyber Kill Chain',
    excerpt:
      'Turning raw Windows Event Logs, Sysmon events, and HTTP alerts into structured investigation timelines for faster SOC escalation.',
    paragraphs: [
      'Raw logs tell you what happened at a single second; frameworks like MITRE ATT&CK and the Cyber Kill Chain help explain where an adversary sits in an attack sequence. Framing an alert this way makes escalations much clearer for senior analysts and stakeholders.',
      'During phishing triage, inspect headers, sender reputation, embedded URLs (using VirusTotal or URLScan.io), and attachment behavior before correlating against authentication and Windows Event Logs. For web attacks, check whether noisy reconnaissance (scanning, 4xx/5xx bursts) escalated into attempted exploitation.',
      'Documenting each incident chronologically — initial indicator, mapped stage, impacted assets, containment action, and follow-up hardening — turns routine investigations into reusable knowledge that strengthens detection rules over time.',
    ],
    takeaways: [
      'Enrich suspicious URLs and hashes safely via threat intelligence tools like VirusTotal and URLScan.io.',
      'Correlate Windows Event Logs and Sysmon telemetry with perimeter alerts to build one clean timeline.',
      'Map confirmed alerts to Cyber Kill Chain or MITRE ATT&CK stages for clearer escalation reporting.',
    ],
  },
];

export const engagementModes = [
  {
    badge: 'Primary Focus',
    title: 'Full-Time Roles',
    subtitle: 'Dhaka On-Site / Hybrid or Worldwide Remote',
    description:
      'Open to SOC Analyst, Network Security Engineer, SecOps, and Information Security roles focused on blue-team defense and enterprise security.',
    points: [
      'Elastic SIEM monitoring, triage & investigation',
      'FortiGate & MikroTik firewall operations',
      '5+ years enterprise IT & identity foundation',
      '1-month notice period · Immediate interview prep',
    ],
    cta: 'Discuss an Opportunity',
  },
  {
    badge: 'Advisory',
    title: 'SIEM & SOC Setup',
    subtitle: 'Project-Based Defense Engineering',
    description:
      'Practical guidance for teams deploying or improving Elastic SIEM (ELK Stack), alert triage playbooks, and centralized LDAP authentication.',
    points: [
      'ELK / Elastic SIEM architecture & log onboarding',
      'Air-gapped SOC deployment guidance',
      'LDAP authentication & RBAC structuring',
      'Triage SOPs and reporting templates',
    ],
    cta: 'Request Consultation',
  },
  {
    badge: 'Infrastructure',
    title: 'Network & Firewall Hardening',
    subtitle: 'Multi-Site & Migration Support',
    description:
      'Hands-on planning and review for FortiGate/MikroTik policies, VLAN segmentation, migrations, and Microsoft 365 / cloud security hygiene.',
    points: [
      'Firewall rule review & access-control cleanup',
      'Branch VLAN segmentation & ISP failover design',
      'Email / data center migration planning',
      'Documentation, diagrams & asset inventory',
    ],
    cta: 'Plan a Project',
  },
];
