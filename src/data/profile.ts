export interface SocialLink {
  id: 'linkedin' | 'github' | 'kaggle' | 'huggingface' | 'ssrn';
  label: string;
  href: string;
  handle: string;
}

export interface TechnicalHighlight {
  index: string;
  title: string;
  description: string;
}

export interface FocusArea {
  index: string;
  title: string;
  domain: string;
  description: string;
  deliverables: string[];
}

export const PROFILE = {
  name: 'Eshan N Mohammed',
  alternateName: 'Hyeon',
  location: 'Thiruvananthapuram, Kerala, India',
  kicker: 'Known as Hyeon · Thiruvananthapuram, Kerala, India',
  headline:
    'Founder of Hyeon | Building Polymorphic Security, Deep Learning Systems & Future Wetware Intelligence.',
  subheadline:
    'Independent systems engineer and researcher focused on client-side zero-knowledge cryptography, first-principles PyTorch architectures, and biological compute paradigms.',
  hyeonUrl: 'https://hyeon-vault.vercel.app',
  ssrnUrl: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6486203',
  email: 'resumebot7@gmail.com',
};

export const ANCHOR_METRICS = [
  { label: 'Flagship Venture', value: 'Hyeon Vault (AES-GCM + LSB)' },
  { label: 'SSRN Publication', value: 'Abstract ID 6486203 (2026)' },
  { label: 'Primary Stack', value: 'PyTorch · WebCrypto · TypeScript' },
  { label: 'Research Base', value: 'Thiruvananthapuram, India' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/eshan-n-mohammed',
    handle: 'in/eshan-n-mohammed',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/eshan-n-mohammed',
    handle: '@eshan-n-mohammed',
  },
  {
    id: 'kaggle',
    label: 'Kaggle',
    href: 'https://www.kaggle.com/eshanmohamed',
    handle: '@eshanmohamed',
  },
  {
    id: 'huggingface',
    label: 'Hugging Face',
    href: 'https://huggingface.co/eshan-n-mohammed',
    handle: '@eshan-n-mohammed',
  },
  {
    id: 'ssrn',
    label: 'SSRN',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6486203',
    handle: 'Paper 6486203',
  },
];

export const HYEON_VENTURE = {
  kicker: 'Flagship Venture · Zero-Trust Security Architecture',
  name: 'Hyeon',
  tagline:
    'Browser-based Steganographic Messaging & Prompt-Driven Polymorphic Security Vaults with client-side AES-GCM encryption.',
  liveUrl: 'https://hyeon-vault.vercel.app',
  displayDomain: 'hyeon-vault.vercel.app',
  highlights: [
    {
      index: '01.',
      title: 'Zero-Knowledge Client Encryption',
      description:
        'All key derivation, authenticated AES-256-GCM encryption, and decryption execute locally inside browser memory via WebCrypto—guaranteeing zero server-side key custody or plaintext exposure.',
    },
    {
      index: '02.',
      title: 'LSB Pixel Steganography',
      description:
        'Embeds authenticated ciphertext inside the least-significant bits of lossless carrier imagery, preserving visual fidelity while concealing payload presence in transit.',
    },
    {
      index: '03.',
      title: 'Prompt-Generated Disguised Interfaces',
      description:
        'Generates polymorphic surface decoys—benign utility shells tailored by natural-language prompt intent—that conceal the underlying encrypted vault until the exact unlock vector is entered.',
    },
  ] as TechnicalHighlight[],
};

export const SSRN_PUBLICATION = {
  metadataLine: 'SSRN Electronic Journal · Abstract 6486203 · Published March 28, 2026',
  title:
    "Reimagining Kerala's Economy: A Multimodal Strategy for Economic Resilience and Industrial Renaissance in Kerala",
  authors: 'Eshan N Mohammed',
  url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6486203',
  summary:
    'Analyzes structural vulnerabilities in remittance-driven consumer economies and formulates an eight-intervention roadmap across four pillars—advanced technical human capital, digitized logistics infrastructure, high-tech manufacturing & vertical agriculture, and globally scalable niche industries—designed to lower debt-to-GSDP ratios and insulate regional growth.',
  bibtex: `@article{mohammed2026reimagining,
  title={Reimagining Kerala's Economy: A Multimodal Strategy for Economic Resilience and Industrial Renaissance in Kerala},
  author={Mohammed, Eshan N},
  journal={SSRN Electronic Journal},
  year={2026},
  month={March},
  note={SSRN Abstract ID 6486203},
  url={https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6486203}
}`,
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01.',
    title: 'Deep Learning & PyTorch Systems',
    domain: 'First-Principles Neural Architectures',
    description:
      'Building neural architectures from first principles, custom attention & NLP/LLM pipelines, and applied predictive modeling in Kaggle competitions.',
    deliverables: ['PyTorch Autograd & Custom Kernels', 'Transformer & NLP Systems', 'Kaggle Competitive Modeling'],
  },
  {
    index: '02.',
    title: 'Polymorphic Cryptography & Privacy',
    domain: 'Client-Side Zero-Trust Infrastructure',
    description:
      'Designing client-side steganography, ephemeral key-exchange protocols, and plausible-deniability web surfaces resistant to passive inspection.',
    deliverables: ['WebCrypto AES-256-GCM', 'Lossless LSB Payload Encoding', 'Polymorphic Decoy Surfaces'],
  },
  {
    index: '03.',
    title: 'Organoid Intelligence & Wetware Computing',
    domain: 'Long-Term Biological Compute R&D',
    description:
      'Long-term R&D vision bridging biological neural networks, closed-loop electrophysiological interfaces, and energy-efficient sovereign AI substrates.',
    deliverables: ['Bio-Silicon Signal Bridging', 'Spiking & Hebbian Plasticity', 'Low-Wattage Sovereign Compute'],
  },
];
