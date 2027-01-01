import type { Dictionary } from './tr'

/** English texts. Keep the same keys as tr.ts; the build stops if one is missing. */
export const en: Dictionary = {
  name: 'Murat Kayık',
  role: 'Data Analyst – Planning and Reporting Specialist',
  cv: { label: 'Download CV', file: '/Murat_Kayik_CV_EN.pdf' },

  nav: {
    label: 'Pages',
    menu: 'Menu',
    language: 'Language',
    home: 'Home',
    about: 'About',
    works: 'My Work',
    certificates: 'Certificates, Training and Projects',
    contact: 'Contact',
  },

  seo: {
    shareTitle: 'Murat Kayık | Data Analyst, Planning and Reporting Specialist',
    shareText: 'My interactive Power BI report, my work and my CV.',
    home: 'Murat Kayık, Istanbul. Data Analyst, Planning and Reporting Specialist. Work built with Power BI, SQL Server and SSAS Tabular.',
    about: 'About Murat Kayık: my experience in data analysis and reporting, where I have worked and my professional skills.',
    works: 'My work: reporting and analysis with Power BI, AI content creation, drone and filming.',
    certificates: 'My Power BI, Python, data visualization and English certificates, projects and licences.',
    contact: 'Send me an email or reach me on LinkedIn. Contact page of Murat Kayık.',
  },

  home: {
    intro:
      'I turn scattered data into reports that teams can use to make decisions. I’m open to data analyst and BI roles.',
    report: 'Explore my report',
    next: 'What’s waiting for you here',
    works: 'Reporting, AI content creation, drone and filming',
    about: 'Who I am and what I do',
    certificates: 'My training, certificates and projects',
    contact: 'How to reach me',
  },

  about: {
    paragraphs: [
      'I was born in Istanbul in 1999 and graduated in Management Information Systems from İstinye University. I still live in Istanbul, and I work here and in the surrounding area. I’m also open to remote, hybrid and relocation roles.',
      'I’ve been working in data analysis and reporting for about 5 years. Alongside that, I create content with AI and shoot drone footage, and I’m still training and improving in both.',
    ],
    experience: 'Experience',
    jobs: [
      {
        when: 'Since September 2026',
        title: 'Volunteer Data Analyst',
        where: 'Krinex AI, remote',
        text: 'I’m responsible for the data and database side of a platform that structures scattered healthcare data.',
      },
      {
        when: 'March 2026 – September 2026',
        title: 'Planning and Reporting Specialist',
        where: 'Koç University, Career Development Center',
        text: 'I moved manually prepared reports to Power BI and wrote data dictionaries and user guides.',
      },
      {
        when: 'July 2023 – August 2025',
        title: 'Data Analyst and Reporting Specialist',
        where: 'MLP Care, R&D',
        text: 'I prepared reports for 15+ business units, and managed and monitored data warehouse and ETL processes for 40+ hospitals.',
      },
      {
        when: 'August 2021 – July 2023',
        title: 'Assistant Data Analyst Specialist',
        where: 'MLP Care, R&D',
        text: 'I took an active role in SSAS Tabular model development and SSIS processes.',
      },
      {
        when: 'November 2019 – March 2020',
        title: 'Intern',
        where: 'Massachusetts Institute of Technology, remote',
        text: 'I worked on image-based data labelling.',
      },
    ],
    skillsTitle: 'Professional Skills',
    skills: [
      { name: 'Languages', text: 'English (Advanced), German (Beginner)' },
      {
        name: 'Business Intelligence and Visualization',
        text: 'MS Power BI, DAX, SSRS, Report Builder, Qlik Sense, Tableau, Qualtrics, MS Office and Access',
      },
      {
        name: 'Data and Modeling',
        text: 'MS SQL Server, SSMS, T-SQL, SSAS (Tabular Model), SSIS, Data Warehouse, Visual Studio',
      },
    ],
  },

  works: {
    hint: 'Scroll or swipe to turn. Select an image to read more.',
    previous: 'Previous',
    next: 'Next',
    projects: 'Projects',
  },

  certificates: {
    view: 'View certificate',
    items: [
      {
        title: 'Moral Machine Turkish Adaptation (2021)',
        role: 'Co-creator, Istanbul',
        text: 'The Turkish adaptation of MIT’s Moral Machine project, presented as my graduation project at the SpeedTech Conference organized by New York Institute of Technology.',
        link: 'https://www.istinye.edu.tr/en/iisbf/bolumler/yonetim-bilisim-sistemleri/news/our-mis-students-made-presentations-speedtech',
        linkLabel: 'View content',
      },
      {
        title: 'Applied Microsoft Power BI, Information and Communication Technologies Authority - BTK - ICT (July 2026)',
        file: '/sertifika-power-bi.pdf',
      },
      {
        title: 'Data Analysis with Python (2025), Participant, Istanbul',
        text: 'Assoc. Prof. Yalçın Özkan - İstinye University',
      },
      {
        title: 'Advanced Storytelling with Data Visualizations (2023), Participant, Istanbul',
        text: 'Certificate of participation in data visualization training (OraTT)',
      },
      {
        title: 'Python Programming from Scratch to Advanced, Information and Communication Technologies Authority - BTK - ICT (June 2023)',
        file: '/sertifika-python.pdf',
      },
      {
        title: 'British Side, Upper Intermediate Certificate (July 2026)',
        file: '/sertifika-british-side.pdf',
      },
    ],
    licencesTitle: 'LICENCES',
    licences: [
      { title: ['Class B', 'Driving Licence'] },
      { title: ['Class A', 'Driving Licence'] },
      { title: ['Class D1', 'Driving Licence'] },
      { title: ['UAV P1', 'Commercial Drone Licence'], file: '/sertifika-iha.pdf' },
    ],
  },

  contact: {
    title: ['Send me an email.', 'Let’s meet!'],
    copy: 'Copy my email',
    copied: 'Copied',
    copiedStatus: 'Email copied',
    copyFallback: 'My email address:',
    name: 'Full name',
    email: 'Email address',
    message: 'Message',
    send: 'Send',
    note: 'Your message reaches my inbox through the Web3Forms service.',
    busy: 'Sending…',
    ok: 'Your message is on its way. Great! I can’t wait to meet you! 🙂',
    error: 'The message wasn’t sent, but your text is still here. Try again or',
    errorLink: 'send it from your own email app',
  },
}
