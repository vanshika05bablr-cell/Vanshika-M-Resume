import { ResumeData, ChatMessage } from './types';

export const RESUME_DATA: ResumeData = {
  personalInfo: {
    name: "Vanshika Malviya",
    email: "vanshika05bablr@xime.org",
    phone: "+91-7999682802",
    role: "PGDM Student | Marketing & HR Enthusiast",
    location: "Bangalore, India",
    linkedin: "https://www.linkedin.com/in/vanshika-malviya-b31495244"
  },
  education: [
    {
      degree: "PGDM",
      institution: "XIME Bangalore",
      year: "2025-27",
      score: "-"
    },
    {
      degree: "BBA",
      institution: "IIPS, Devi Ahilya University, Indore",
      year: "2021-24",
      score: "8.14/10.00 CGPA"
    },
    {
      degree: "12th Grade, CBSE",
      institution: "Carmel Convent School, Manasa",
      year: "2021",
      score: "90.4%"
    },
    {
      degree: "10th Grade, CBSE",
      institution: "Carmel Convent School, Manasa",
      year: "2019",
      score: "88.8%"
    }
  ],
  internships: [
    {
      role: "HR Associate",
      company: "TEN: Marketing",
      duration: "Feb 2024 – May 2024",
      description: [
        "Screened resumes and conducted phone interviews for potential candidates.",
        "Onboarded hired candidates and managed a team of 6 members.",
        "Handled orientation, resolved queries, and facilitated team building activities.",
        "Organized and assisted with weekly meetings."
      ]
    },
    {
      role: "Stock Market Intern",
      company: "Acmegrade",
      duration: "Dec 2022 – Feb 2023",
      description: [
        "Trained in stock market basics and technical analysis.",
        "Conducted research projects using MoneyControl and TradingView."
      ]
    },
    {
      role: "Sales Associate",
      company: "Potentia (Startup)",
      duration: "Oct 2022 – Nov 2022",
      description: [
        "Generated leads and pitched services to potential customers.",
        "Set up offline meetings and negotiated deals.",
        "Interacted virtually with business owners to understand customer demands."
      ]
    }
  ],
  certifications: [
    {
      name: "Google Data Analytics Professional Certificate",
      provider: "Coursera",
      date: "Ongoing",
      details: [
        "Training in data collection, cleaning, processing, and analysis.",
        "Data visualization for insights."
      ]
    },
    {
      name: "Introduction to AI",
      provider: "Great Learning",
      date: "Mar 2024",
      details: [
        "Learned AI/ML basics, neural networks, and NLP."
      ]
    },
    {
      name: "Investment Risk Management",
      provider: "Coursera",
      date: "Feb 2024",
      details: [
        "Calculated value at risk and quantified risk-to-reward ratios."
      ]
    }
  ],
  skills: [
    {
      category: "Technical Tools",
      items: ["MS Excel", "Word", "PowerPoint", "PostgreSQL", "Data Visualization"]
    },
    {
      category: "Soft Skills",
      items: ["Customer Service", "Presentation", "Communication", "Leadership", "Team Management", "Negotiation"]
    },
    {
      category: "Areas of Interest",
      items: ["Analytics", "AI & Machine Learning", "Talent Acquisition", "Dance"]
    }
  ],
  awards: [
    {
      title: "Runner up in Fashion Walk, Utopia’25",
      date: "July 2025"
    },
    {
      title: "First position in Interschool Group Dance Competition",
      date: "Jan 2020"
    },
    {
      title: "Second position in Volleyball Intraschool",
      date: "Nov 2019"
    }
  ]
};

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'intro',
    role: 'model',
    text: "Hi. I am the AI assistant for Vanshika Malviya. How can I help you regarding her professional profile?"
  }
];