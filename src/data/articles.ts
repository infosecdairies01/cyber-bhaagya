export interface ArticleMeta {
  slug: string
  title: string
  excerpt: string
  category: string
  categoryColor: string
  date: string
  readTime: string
  coverImage: string
  featured: boolean
}

// Sorted newest-first — always keep this order so UI doesn't need to sort
export const articles: ArticleMeta[] = [
  {
    slug: '3-frameworks-every-cybersecurity-team-misses',
    title: 'The 3 Frameworks Every Cybersecurity Team Misses',
    excerpt: "Your SOC knows MITRE ATT&CK and OWASP Top 10 cold. Ask about NIST CSF, CIS Controls v8, or Zero Trust and you get blank stares — and that's exactly the gap red teams walk through.",
    category: 'Strategy',
    categoryColor: '#5a1a4a',
    date: 'July 27, 2026',
    readTime: '7 min',
    coverImage: '/images/posts/frameworks-cover.svg',
    featured: true,
  },
  {
    slug: 'nmap-the-tool-that-sees-networks-before-you-do',
    title: 'Nmap: The Tool That Sees Networks Before You Do',
    excerpt: "Everyone throws the word around like it's common knowledge. It isn't. Here's Nmap explained as a concept you actually get — TCP handshakes, scan types, port states, and where the legal line really is.",
    category: 'Reconnaissance',
    categoryColor: '#6b4a1a',
    date: 'July 11, 2026',
    readTime: '11 min',
    coverImage: '/images/posts/nmap-cover.svg',
    featured: true,
  },
  {
    slug: 'wireshark-the-complete-breakdown',
    title: 'Wireshark — The Complete Breakdown',
    excerpt: "Every time you go online, your device is talking — in packets, hundreds of times a second. Wireshark makes that invisible conversation visible. Every column, every filter, every feature, section by section.",
    category: 'Networking',
    categoryColor: '#1a5a6b',
    date: 'July 6, 2026',
    readTime: '15 min',
    coverImage: '/images/posts/wireshark-cover.jpg',
    featured: true,
  },
  {
    slug: 'malware-dwell-time-194-days',
    title: '3 Seconds Was Just The Beginning — What Malware Does For The Next 194 Days',
    excerpt: "The ransomware is the last thing that happens. Here's what happened in the 194 days before that.",
    category: 'Malware',
    categoryColor: '#6b1a1a',
    date: 'June 29, 2026',
    readTime: '12 min',
    coverImage: '/images/posts/malware-dwell-cover.jpg',
    featured: true,
  },
  {
    slug: 'ai-jailbreaking-complete-guide',
    title: 'AI Jailbreaking: The Complete Guide to the Technique That Breaks Every AI',
    excerpt: "Every AI has rules. A jailbreak convinces it to forget them — without hacking a single line of code. Here's the full story: how it works, the real incidents, and where to learn.",
    category: 'AI Security',
    categoryColor: '#2d1a6b',
    date: 'June 25, 2026',
    readTime: '14 min',
    coverImage: '/images/posts/ai-jailbreaking-cover.jpg',
    featured: true,
  },
  {
    slug: '6-hacker-devices-how-to-protect-yourself',
    title: '6 Devices That Shouldn\'t Exist — And How to Protect Yourself From Each',
    excerpt: "They're legal to buy. They've been used in real attacks. Here's what each device does to you — and the exact steps that stop it.",
    category: 'Hardware',
    categoryColor: '#6b1a1a',
    date: 'June 13, 2026',
    readTime: '11 min',
    coverImage: '/images/posts/hacker-devices-cover.jpg',
    featured: false,
  },
  {
    slug: 'osint-how-hackers-find-you',
    title: 'How Hackers Use OSINT to Find You',
    excerpt: "You post a photo. They find your city, your job, your routine.",
    category: 'OSINT',
    categoryColor: '#1a6b3c',
    date: 'June 1, 2026',
    readTime: '6 min',
    coverImage: '/images/posts/osint-cover.jpg',
    featured: true,
  },
  {
    slug: 'phishing-red-flags',
    title: '5 Phishing Red Flags Nobody Talks About',
    excerpt: 'The link looked real. The email felt urgent. Classic.',
    category: 'Phishing',
    categoryColor: '#8b1a1a',
    date: 'May 24, 2026',
    readTime: '4 min',
    coverImage: '/images/posts/phishing-cover.jpg',
    featured: false,
  },
  {
    slug: 'your-metadata-is-talking',
    title: 'Your Metadata Is Talking. Are You Listening?',
    excerpt: "Every file you send carries a shadow. Here's how to read it.",
    category: 'Forensics',
    categoryColor: '#1a3a6b',
    date: 'May 15, 2026',
    readTime: '7 min',
    coverImage: '/images/posts/forensics-cover.jpg',
    featured: false,
  },
  {
    slug: 'social-engineering-playbook',
    title: 'The Social Engineering Playbook',
    excerpt: 'Nobody hacks the firewall when a human will open the door.',
    category: 'Awareness',
    categoryColor: '#6b5a1a',
    date: 'May 8, 2026',
    readTime: '8 min',
    coverImage: '/images/posts/social-cover.jpg',
    featured: false,
  },
]
