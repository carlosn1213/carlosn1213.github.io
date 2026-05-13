// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'carlosn1213',
  },

  base: '/',

  projects: {
    github: {
      display: true,
      header: 'Github Projects',
      mode: 'automatic',

      automatic: {
        sortBy: 'updated',
        limit: 4,

        exclude: {
          forks: false,
          projects: [],
        },
      },

      manual: {
        projects: [],
      },
    },

    external: {
      header: 'Research & Bioinformatics Projects',

      projects: [
        {
          title: 'Genome Annotation Project',

          description:
            'Annotated bacterial genomes using Prokka and performed 16S rRNA analysis for species identification and phylogenetic comparison.',

          imageUrl: '',
          link: '',
        },

        {
          title: 'Galaxy Workflow Analysis',

          description:
            'Performed sequencing quality control, trimming, genome assembly, and assembly evaluation using FastQC, fastp, SPAdes, and QUAST in Galaxy.',

          imageUrl: '',
          link: '',
        },

        {
          title: 'Microbial Genomics & Phylogeny',

          description:
            'Used TYGS, iTOL, BLAST, and genome analysis workflows to study microbial relationships and genomic features.',

          imageUrl: '',
          link: '',
        },

        {
          title: 'Ecological Field Data Collection',

          description:
            'Collected and analyzed ecological and environmental data through field observations and biological surveys in California ecosystems.',

          imageUrl: '',
          link: '',
        },

        {
          title: 'Independent Amplicon Analysis (DADA2)',

          description:
            'Completed a full microbiome amplicon sequencing workflow using DADA2 in Galaxy, including quality filtering, denoising, sequence merging, taxonomy assignment, alpha diversity, beta diversity, NMDS Bray-Curtis analysis, and taxonomic composition analysis of avian microbiome communities.',

          imageUrl: '',
          link: '',
        },
      ],
    },
  },

  seo: {
    title: 'Carlos Nunez | Biology & Bioinformatics Student',

    description:
      'Biology student at CSU Stanislaus with experience in bioinformatics, microbiology, microbial genomics, ecological data collection, and biological data analysis.',

    imageURL: '',
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/carlos-nunez-41b711195/',

    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    skype: '',
    telegram: '',

    website: 'https://carlosn1213.github.io',

    phone: '',

    email: 'rossco1213@gmail.com',
  },

  resume: {
    fileUrl: '',
  },

  skills: [
    'Bioinformatics',
    'Genome Assembly',
    'Genome Annotation',
    'Microbiology',
    'Genetics',
    'Galaxy',
    'Prokka',
    'SPAdes',
    'QUAST',
    'FastQC',
    'DADA2',
    'Amplicon Sequencing',
    'Microbiome Analysis',
    'Alpha Diversity Analysis',
    'Beta Diversity Analysis',
    'NMDS Bray-Curtis Analysis',
    'Taxonomic Classification',
    'Sequence Quality Control',
    'Data Visualization',
    'Microbial Community Analysis',
    'Python',
    'Java',
    'SQL',
    'Excel',
    'GIS',
    'Ecological Data Collection',
    'Public Health Event Coordination',
    'Data Analysis',
    'Sequence Analysis',
    'Phylogenetics',
  ],

  experiences: [
    {
      company: 'Bay Valley Tech',

      position: 'IT Intern',

      from: '',
      to: '',

      companyLink: '',
    },

    {
      company: 'California State University, Stanislaus',

      position:
        'Biology Student Research & Laboratory Experience',

      from: '',
      to: '',

      companyLink: '',
    },
  ],

  certifications: [
    {
      name: '',
      body: '',
      year: '',
      link: '',
    },
  ],

  educations: [
    {
      institution:
        'California State University, Stanislaus',

      degree: 'BS Biological Sciences',

      from: '',
      to: '',
    },
  ],

  publications: [
    {
      title: '',
      conferenceName: '',
      journalName: '',
      authors: '',
      link: '',
      description: '',
    },
  ],

  blog: {
    source: '',
    username: '',
    limit: 2,
  },

  googleAnalytics: {
    id: '',
  },

  hotjar: {
    id: '',
    snippetVersion: 6,
  },

  themeConfig: {
    defaultTheme: 'coffee',

    disableSwitch: false,

    respectPrefersColorScheme: false,

    displayAvatarRing: true,

    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'procyon',
    ],

    customTheme: {
      primary: '#fc055b',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },

  footer: `Made with <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a> and ❤️`,

  enablePWA: true,
};

export default CONFIG;
