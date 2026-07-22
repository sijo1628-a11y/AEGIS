/**
 * cybersecurity.js
 * ----------------
 * Topic schema (keep every entry to this shape so brain.js can search it):
 * {
 *   id:       'unique-slug',
 *   keywords: ['lowercase', 'terms', 'that', 'should', 'trigger', 'this'],
 *   title:    'Display Title',
 *   content:  'The answer text. Keep it a short paragraph or two.',
 *   examples: ['optional', 'short', 'illustrative', 'lines']   // omit or [] if none
 * }
 *
 * This file is a STARTER SET — the plan calls for ~80+ entries here
 * (CIA Triad, OWASP Top 10, MITRE ATT&CK, malware families, social
 * engineering, crypto, forensics, cloud security, etc). Add more
 * objects to CYBERSECURITY_KB following the shape above; brain.js
 * doesn't need any other change to pick them up.
 */

const CYBERSECURITY_KB = [
  {
    id: 'cia-triad',
    keywords: ['cia triad', 'confidentiality integrity availability', 'cia'],
    title: 'CIA Triad',
    content: 'The CIA Triad is the core model for information security goals: Confidentiality (only authorized parties can access data), Integrity (data is accurate and unaltered), and Availability (systems and data are accessible when needed). Most security controls map to protecting one or more of these three.',
    examples: []
  },
  {
    id: 'owasp-top-10',
    keywords: ['owasp', 'owasp top 10', 'web app vulnerabilities'],
    title: 'OWASP Top 10',
    content: 'The OWASP Top 10 is a regularly updated list of the most critical web application security risks, maintained by the Open Worldwide Application Security Project. Recurring categories include broken access control, cryptographic failures, injection, insecure design, and security misconfiguration. Treat it as a checklist for what to test and defend against, not an exhaustive list.',
    examples: []
  },
  {
    id: 'phishing',
    keywords: ['phishing', 'spear phishing', 'social engineering email'],
    title: 'Phishing',
    content: 'Phishing is a social engineering attack that uses deceptive messages (usually email) to trick a target into revealing credentials, clicking a malicious link, or opening a malicious attachment. Spear phishing targets a specific individual using personalized details; whaling targets senior executives.',
    examples: []
  },
  {
    id: 'mitre-attck',
    keywords: ['mitre attack', 'att&ck', 'mitre attck framework'],
    title: 'MITRE ATT&CK',
    content: 'MITRE ATT&CK is a knowledge base of adversary tactics and techniques observed in real-world attacks, organized into a matrix (Reconnaissance, Initial Access, Execution, Persistence, Privilege Escalation, and more). Defenders use it to map detections and gaps against known attacker behavior.',
    examples: []
  },
  {
    id: 'malware-types',
    keywords: ['malware types', 'virus vs worm', 'trojan', 'ransomware', 'spyware'],
    title: 'Malware Types',
    content: 'Common malware categories: viruses (attach to files, need a host to spread), worms (self-replicate across networks without a host file), trojans (disguise as legitimate software), ransomware (encrypts data and demands payment), and spyware (covertly collects information).',
    examples: []
  },
  {
    id: 'encryption-basics',
    keywords: ['encryption', 'symmetric vs asymmetric', 'aes', 'rsa'],
    title: 'Encryption Basics',
    content: 'Symmetric encryption (e.g. AES) uses one shared key for both encryption and decryption — fast, but the key must be distributed securely. Asymmetric encryption (e.g. RSA) uses a public/private key pair, solving the key-distribution problem at the cost of speed; it is commonly used to exchange a symmetric session key (as in TLS).',
    examples: []
  },
  {
    id: 'zero-trust',
    keywords: ['zero trust', 'zero trust architecture'],
    title: 'Zero Trust',
    content: 'Zero Trust is a security model built on "never trust, always verify" — no user or device is trusted by default, even inside the network perimeter. It relies on continuous authentication, least-privilege access, and micro-segmentation rather than a hardened perimeter with a trusted interior.',
    examples: []
  },
  {
    id: 'incident-response',
    keywords: ['incident response', 'ir process', 'ir steps'],
    title: 'Incident Response Lifecycle',
    content: 'The typical incident response lifecycle: Preparation, Identification, Containment, Eradication, Recovery, and Lessons Learned. Containment is usually split into short-term (stop the bleeding) and long-term (rebuild clean) phases.',
    examples: []
  }
];

if (typeof module !== 'undefined' && module.exports) module.exports = CYBERSECURITY_KB;
