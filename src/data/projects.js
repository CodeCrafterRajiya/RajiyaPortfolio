import { assetUrl } from './assets.js'

export const projects = [
  {
    id: 'intstack',
    name: 'Intstack',
    subtitle: 'Telecom record processing',
    category: 'Web application',
    description:
      'An ASP.NET Core MVC web application that ingests and processes telecom CDR, IPDR and ISD log files. It parses records, extracts key metrics and saves structured details to PostgreSQL through RESTful APIs and ADO.NET, with an interactive Syncfusion UI.',
    technologies: [
      'ASP.NET Core MVC',
      'C#',
      'PostgreSQL',
      'ADO.NET',
      'REST APIs',
      'JavaScript',
      'AJAX',
      'Syncfusion',
    ],
    image: assetUrl('images/project-intstack.svg'),
    imageAlt:
      'Abstract dashboard illustration for the Intstack telecom record platform',
    confidential: true,
  },
  {
    id: 'intstack-wpf',
    name: 'Intstack WPF',
    subtitle: 'Desktop record analysis',
    category: 'Desktop application',
    description:
      'A Windows desktop application built with WPF and C# to process and analyse CDR, IPDR and ISD data files. It automates file reading and parsing workflows, storing structured records in PostgreSQL via ADO.NET with a Syncfusion-powered UI.',
    technologies: [
      'C#',
      'WPF',
      'XAML',
      'PostgreSQL',
      'ADO.NET',
      'Syncfusion',
    ],
    image: assetUrl('images/project-intstack-wpf.svg'),
    imageAlt:
      'Abstract desktop window illustration for the Intstack WPF application',
    confidential: true,
  },
  {
    id: 'osint',
    name: 'OSINT',
    subtitle: 'Multi-format file intelligence',
    category: 'Web application',
    description:
      'An ASP.NET Core MVC application that streamlines OSINT file management. It processes PDF, Excel, CSV, image, text and JSON files, extracting file metadata and embedded user data, then stores and retrieves structured records in PostgreSQL through RESTful APIs.',
    technologies: [
      'ASP.NET Core MVC',
      'C#',
      'PostgreSQL',
      'ADO.NET',
      'REST APIs',
      'Syncfusion',
    ],
    image: assetUrl('images/project-osint.svg'),
    imageAlt:
      'Abstract illustration of OSINT files flowing into a structured database',
    confidential: true,
  },
  {
    id: 'sdr-decode',
    name: 'SDR Decode',
    subtitle: 'Signal data decoding',
    category: 'Windows application',
    description:
      'A Windows application built with C# and ASP.NET Core to decode SDR details and parse corresponding user data from files. Structured records are saved to PostgreSQL through ADO.NET and RESTful APIs, with a Syncfusion-based interface.',
    technologies: [
      'C#',
      'ASP.NET Core',
      'PostgreSQL',
      'ADO.NET',
      'REST APIs',
      'Syncfusion',
    ],
    image: assetUrl('images/project-sdr.svg'),
    imageAlt:
      'Abstract spectrum and waveform illustration for the SDR Decode application',
    confidential: true,
  },
]
