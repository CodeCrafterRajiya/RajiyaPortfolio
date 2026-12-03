import { assetUrl } from './assets.js'

// Replace these files in public/ and update the names below if you rename them.
// If you replace a file without renaming it, bump assetVersion so browsers
// fetch the new copy instead of a cached one.
const assetVersion = '3'
const resumeFile = 'Rajiya-Bano-Resume.pdf'
const photoFile = 'profile.jpg'

export const profile = {
  name: 'Rajiya Bano',
  initials: 'RB',
  title: '.NET Developer',
  experienceLabel: '3 years of experience',
  availability: 'Open to .NET and full-stack opportunities',
  location: 'Lucknow, Uttar Pradesh, India',
  shortLocation: 'Lucknow, India',
  email: 'rajiyabano834@gmail.com',
  phone: '+91 73071 01211',
  phoneHref: '+917307101211',
  socials: {
    github: 'https://github.com/CodeCrafterRajiya',
    linkedin: 'https://www.linkedin.com/in/rajiya-bano-76ba213a5',
  },
  resumeUrl: assetUrl(`${resumeFile}?v=${assetVersion}`),
  resumeFileName: 'Rajiya-Bano-Resume.pdf',
  photo: assetUrl(`${photoFile}?v=${assetVersion}`),
  heroIntro:
    'Software Developer with 3 years of experience in C#, ASP.NET Core and ASP.NET MVC. I build RESTful APIs, work with SQL and PostgreSQL databases, and create responsive front-end experiences with React JS.',
  stats: [
    { value: '3', label: 'Years of experience' },
    { value: '4', label: 'Enterprise projects' },
    { value: '2026', label: 'B.Tech CSE' },
  ],
  quickFacts: [
    { label: 'Experience', value: '3 years' },
    { label: 'Education', value: 'B.Tech CSE, 2026' },
    { label: 'Location', value: 'Lucknow, India' },
    { label: 'Focus', value: '.NET + React' },
  ],
  about: {
    intro:
      'I am a .NET developer based in Lucknow with 3 years of experience building enterprise software at Fact Finding Tech Pvt. Ltd.',
    body: [
      'My work spans ASP.NET Core MVC web applications, WPF desktop tools, and the APIs and data layers behind them. I have built platforms that ingest and process CDR, IPDR and ISD records, manage OSINT files in many formats, and decode SDR data — turning complex inputs into structured, searchable records.',
      'I work mostly with C#, ASP.NET Core, ADO.NET, PostgreSQL and Syncfusion, and I am comfortable on the front end with HTML, CSS, JavaScript, AJAX and React JS. I care about clean data flow, reliable APIs, and interfaces that make complex information easier to work with.',
    ],
    focus: [
      {
        icon: 'web',
        title: 'Web applications',
        text: 'ASP.NET Core MVC applications with RESTful APIs and PostgreSQL behind them.',
      },
      {
        icon: 'desktop',
        title: 'Desktop tools',
        text: 'WPF applications that automate file parsing, analysis and data entry.',
      },
      {
        icon: 'data',
        title: 'APIs & data',
        text: 'ADO.NET data access, SQL Server and PostgreSQL, and integrations that hold up.',
      },
    ],
  },
}

export const experience = [
  {
    id: 'fact-finding-tech',
    role: 'Junior Developer',
    company: 'Fact Finding Tech Pvt. Ltd.',
    companyMark: 'FF',
    duration: 'Jan 2024 – Nov 2026',
    location: 'Lucknow, Uttar Pradesh',
    summary:
      'Building enterprise web and desktop applications across telecom data processing, OSINT file management and SDR decoding.',
    highlights: [
      'Developed Intstack, an ASP.NET Core MVC web application that ingests and processes telecom CDR, IPDR and ISD records, extracting key metrics and saving structured details to PostgreSQL through RESTful APIs and ADO.NET.',
      'Built the Intstack WPF desktop application in C#, automating file reading and parsing workflows with a Syncfusion-powered UI.',
      'Designed OSINT file-management workflows for PDF, Excel, CSV, image, text and JSON files, extracting file metadata and embedded user data into structured records.',
      'Developed SDR Decode to parse SDR details and user data from files and store structured records in PostgreSQL.',
      'Implemented RESTful APIs and ADO.NET data access, and built responsive interfaces with HTML, CSS, JavaScript, AJAX and Syncfusion.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core MVC',
      'WPF',
      'XAML',
      'ADO.NET',
      'REST APIs',
      'PostgreSQL',
      'Syncfusion',
      'JavaScript',
      'AJAX',
    ],
  },
]

export const education = [
  {
    id: 'btech-cse',
    year: '2026',
    icon: 'degree',
    degree: 'B.Tech in Computer Science',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University',
    location: 'Lucknow, Uttar Pradesh',
    featured: true,
  },
  {
    id: 'diploma-it',
    year: '2023',
    icon: 'diploma',
    degree: 'Diploma in Information Technology',
    institution: 'Board of Technical Education, Lucknow',
    location: 'Lucknow, Uttar Pradesh',
  },
  {
    id: 'class-12',
    year: '2020',
    icon: 'school',
    degree: 'Class 12',
    institution: 'UP Board',
    location: 'Uttar Pradesh',
  },
  {
    id: 'class-10',
    year: '2018',
    icon: 'school',
    degree: 'Class 10',
    institution: 'UP Board',
    location: 'Uttar Pradesh',
  },
]
