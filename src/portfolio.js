/*
 * Single source of truth for the portfolio.
 * Edit this file to update the site. The AI assistant (api/chat.js) reads the
 * same data, so anything here is something the assistant can answer about.
 * Keep it plain data: no JSX, no imports.
 */

export const profile = {
  name: "Rohan Shirish Waghode",
  shortName: "Rohan Waghode",
  headline: "Business Analytics & AI Product",
  roles: [
    "Business Intelligence Analyst",
    "Pricing & Cost Analytics",
    "AI Product Analyst",
    "Data Strategy"
  ],
  location: "Tempe, Arizona, USA",
  pitch:
    "I turn scattered data into decisions leaders trust. MS Business Analytics candidate at ASU's W. P. Carey School of Business (GPA 3.96) with an engineering background in data science, I build BI dashboards, pricing models and GenAI tools that cut manual work and sharpen strategy.",
  // The hero's one sentence; `pitch` stays the fuller summary the chat assistant reads.
  heroLine:
    "I build BI dashboards, pricing models and GenAI tools that turn scattered data into decisions leaders trust.",
  availability:
    "Graduating December 2026 and open to full-time roles in business analytics, BI, pricing analytics and AI product.",
  resumeLink: "",
  email: "rohansw2003@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/rohan-waghode-8ba687211",
    github: "https://github.com/RSW1511"
  }
};

export const impactMetrics = [
  {value: "3.96", label: "GPA, MS Business Analytics at ASU"},
  {value: "50+", label: "Source systems unified in one BI view"},
  {value: "30–40%", label: "Manual reporting effort removed"},
  {value: "~87%", label: "Of federal bid price traced to wage rules"},
  {value: "2M+", label: "Lines of code analysed in IEEE project"},
  {value: "+15%", label: "Engagement lift from analytics recommendations"}
];

export const valueProps = [
  {
    title: "Business Intelligence",
    body: "Requirements gathering with leadership, KPI design, and Tableau / Power BI dashboards that replace spreadsheet reporting."
  },
  {
    title: "Pricing & Cost Analytics",
    body: "Scenario engines and cost models that trace every number to its source, so pricing decisions are defensible."
  },
  {
    title: "Applied GenAI",
    body: "LLM, retrieval and LangChain solutions scoped to a business problem, with usage analytics to prove they work."
  },
  {
    title: "Process & Operations",
    body: "Lean Six Sigma thinking, root cause analysis and automation that removes manual effort and reconciliation errors."
  }
];

export const skillGroups = [
  {
    group: "Analytics & BI",
    skills: ["SQL (MySQL, PostgreSQL)", "Power BI (DAX)", "Tableau", "Excel & Power Query", "KPI design", "Predictive analytics", "Data mining"]
  },
  {
    group: "AI & Machine Learning",
    skills: ["Generative AI & LLMs", "LangChain", "Embeddings & semantic search", "TensorFlow", "scikit-learn", "Computer vision (OpenCV)", "NLP"]
  },
  {
    group: "Data Engineering & Cloud",
    skills: ["Python (Pandas, NumPy)", "AWS", "Docker", "GCP / Vertex AI", "Data validation & cleansing", "REST APIs", "Django / Flask"]
  },
  {
    group: "Business & Strategy",
    skills: ["Business requirements", "Product roadmaps", "Root cause analysis", "Lean Six Sigma", "Stakeholder management", "Documentation & training", "Agile delivery"]
  }
];

export const experience = [
  {
    role: "Pricing & Cost Analytics Consultant",
    type: "Part-time",
    company: "Patriot Enterprises LLC",
    companyNote: "Federal services contractor",
    location: "Remote",
    period: "Aug 2026 – Present",
    highlights: [
      "Built a pricing and staffing scenario engine on AWS and Docker, combining PWS staffing, DOL wage determinations, OPM GS tables and company rates.",
      "Replaced version-heavy Excel models with one validated, documented scenario engine.",
      "Traced labor and fringe costs for 42 hourly positions to source documents with the finance lead for compliance.",
      "Showed that ~87% of the bid price is fixed by wage and fringe rules, focusing pricing strategy on indirect rates.",
      "Added data validation, a source-linked decision log and automated reporting exports."
    ],
    tags: ["Pricing", "AWS", "Docker", "Compliance", "Scenario modeling"]
  },
  {
    role: "Business Intelligence Analyst",
    type: "Part-time, graduate role",
    company: "W. P. Carey School of Business, Career Services, Arizona State University",
    location: "Tempe, AZ",
    period: "Feb 2026 – Aug 2026",
    highlights: [
      "Partnered with leadership and SMEs to define requirements and KPIs; built Tableau and Power BI (DAX) dashboards consolidating 50+ source systems.",
      "Cut manual reporting effort by 30% by automating workflows with SQL, Excel Power Query and scheduled refreshes.",
      "Owned a cross-team issue log, driving follow-up and escalation for ~30% faster issue closure.",
      "Cleaned and analyzed SQL and Excel data to surface trends, anomalies and root causes, and turned findings into corrective actions."
    ],
    tags: ["Tableau", "Power BI", "SQL", "KPIs", "Stakeholders"]
  },
  {
    role: "Strategy Planner & Data Program Coordinator",
    type: "Part-time",
    company: "Korslet Pvt. Ltd.",
    companyNote: "IT & consulting services",
    location: "Thane, India",
    period: "Aug 2023 – Jul 2024",
    highlights: [
      "Automated weekly operational metrics and status trackers with SQL and Python, cutting manual effort by 40%.",
      "Mapped and documented business processes and data flows for 50+ stakeholders, reducing reconciliation errors by 30%.",
      "Performed root cause analysis on process drop-off points and recommended corrective actions that lifted adoption by 12%.",
      "Contributed to product roadmaps and responsive UI prototypes for MVPs with Django back ends."
    ],
    tags: ["Strategy", "Automation", "Process mapping", "Python"]
  },
  {
    role: "Data Scientist & Project Manager",
    type: "Part-time, concurrent with B.E.",
    company: "University of Mumbai, Data Science & Analytics Program",
    location: "Thane, India",
    period: "Aug 2022 – Jul 2025",
    highlights: [
      "Turned multi-source engagement analysis (SQL, Python, Excel) into leadership recommendations that lifted engagement by 15%.",
      "Evaluated AI and non-AI automation proposals through a structured review to a decision.",
      "Managed data projects end to end through validation, reconciliation and versioned documentation.",
      "Trained student and industry teams with user guides and standard procedures."
    ],
    tags: ["Project management", "Analytics", "AI evaluation", "Training"]
  },
  {
    role: "Full Stack Developer Intern",
    type: "Internship",
    company: "IEEE Bombay Section",
    location: "Mumbai, India",
    period: "",
    highlights: [
      "Delivered community portal features, streamlined workflows and improved site performance."
    ],
    tags: ["Web development", "Django"]
  }
];

export const education = [
  {
    school: "Arizona State University, W. P. Carey School of Business",
    degree: "MS in Business Analytics",
    period: "Expected Dec 2026",
    location: "Tempe, AZ",
    detail: "GPA 3.96 / 4.00",
    coursework: ["Predictive Analytics", "Data Mining", "Data Management", "Data Visualization", "Operations Analytics", "Information Systems & Tech Consulting"],
    url: "https://wpcarey.asu.edu/masters-programs/business-analytics"
  },
  {
    school: "University of Mumbai (A. P. Shah Institute of Technology)",
    degree: "B.E. Computer Science & Engineering (Data Science), Honors in AI & ML",
    period: "May 2025",
    location: "Thane, India",
    detail: "Honors specialization in Artificial Intelligence & Machine Learning",
    coursework: [],
    url: "https://www.apsit.edu.in/"
  }
];

export const publications = [
  {
    title: "C3 – Code Commit Collab: A Collaborative Code Editor using Repository Level LLM",
    venue: "2025 3rd International Conference on Communication, Security, and Artificial Intelligence (ICCSAI), IEEE",
    date: "April 2025",
    pages: "pp. 2071–2076",
    authors: "A. Aher, R. S. Waghode, M. Jamsutkar, A. J. Patil, U. Padelkar, D. S. Gat",
    role: "Team Lead",
    summary:
      "A real-time collaborative code editor that uses repository-level LLMs and LangChain retrieval for semantic code search, auto-generated README files and commit messages, plus a small language model for code validation. Usage analytics covered 2M+ lines of code, with Power BI dashboards tracking reliability KPIs.",
    doi: "10.1109/ICCSAI64074.2025.11064134",
    links: [
      {label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11064134"},
      {label: "DOI", url: "https://doi.org/10.1109/ICCSAI64074.2025.11064134"}
    ]
  },
  {
    title: "E-Commerce Recommendation and Price Optimization Using DNN",
    venue: "Journal of Emerging Computer Research and Applications (JECRA), Vol. 2, Issue 1, Alborear Press",
    date: "January 2025",
    pages: "pp. 1–10",
    authors: "R. Waghode, M. Jamsutkar, V. Joshi, A. Dhumal, P. Pangarkar",
    role: "First & Corresponding Author",
    summary:
      "A hybrid e-commerce recommendation engine that scores user interests from tagged interactions, adds a feedback loop so users can down-weight unwanted tags, and clusters users and product categories with cosine similarity to cut comparisons and raise simulated accuracy to about 81% at tight thresholds. A deep neural network layer recommends optimized prices from each product's price range and pricing strategy.",
    doi: "",
    links: [
      {label: "Read paper (PDF)", url: "https://www.alborearpress.com/jecra/p/Jan25/JECRA11.pdf"},
      {label: "Journal", url: "https://alborearpress.com/jecra/jecraHome"}
    ]
  }
];

export const projects = [
  {
    name: "Federal Bid Pricing & Staffing Scenario Engine",
    category: "Pricing Analytics",
    featured: true,
    problem: "Bid pricing lived in many versions of Excel files, and labor costs were hard to defend in a compliance review.",
    approach: "Built one validated scenario engine on AWS and Docker that joins PWS staffing, DOL wage determinations, OPM GS tables and company rates, with a source-linked decision log.",
    impact: "Traced costs for 42 hourly positions to source and showed ~87% of price is fixed by wage and fringe rules, refocusing strategy on indirect rates.",
    stack: ["Python", "AWS", "Docker", "Excel"],
    links: [],
    note: "Client work: code and data are confidential."
  },
  {
    name: "C3 – Code Commit Collab",
    category: "GenAI · Published (IEEE)",
    featured: true,
    problem: "Teams lose time finding code, writing documentation and commit messages, and keeping a shared codebase valid.",
    approach: "Led the team building a collaborative editor with LangChain semantic search over repositories, LLM-generated READMEs and commit messages, and a small language model for code validation.",
    impact: "Published in IEEE Xplore (ICCSAI 2025). Analytics over 2M+ lines of code; Power BI dashboards tracking reliability KPIs.",
    stack: ["LangChain", "LLMs", "Embeddings", "Power BI", "Python"],
    links: [
      {label: "Paper", url: "https://ieeexplore.ieee.org/document/11064134"},
      {label: "DOI", url: "https://doi.org/10.1109/ICCSAI64074.2025.11064134"}
    ]
  },
  {
    name: "Pitch Presentation Analyzer",
    category: "AI for Business Communication",
    featured: true,
    problem: "Grading student pitch videos against a rubric is slow and inconsistent, and the videos can be several GB each.",
    approach: "Streaming pipeline: ffmpeg audio and frame sampling, faster-whisper transcripts, delivery metrics (pace, pauses, filler words), prosody with librosa, optional MediaPipe gaze and gesture cues, and an LLM that scores against a custom rubric.",
    impact: "Produces a structured JSON report and rubric-based feedback through a Streamlit UI, and is designed to scale to many large videos with task workers.",
    stack: ["Python", "Whisper", "librosa", "MediaPipe", "LLM", "Streamlit"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/pitch-analyzer"}]
  },
  {
    name: "Clozyt: Swipe-Based Fashion Recommender",
    category: "Recommendation Systems · E-commerce",
    featured: true,
    problem: "Shoppers face catalogs from many brands with no fast way to discover items that match their taste.",
    approach: "Swipe interface over product catalogs from 8+ fashion brands, using TF-IDF + TruncatedSVD embeddings (optional SBERT and FAISS), caching and prebuffering so each swipe is instant.",
    impact: "Real-time preference learning from swipes with a robust fallback path, built as a Streamlit app.",
    stack: ["Python", "scikit-learn", "SBERT", "FAISS", "Streamlit"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/Clozyt_2"}]
  },
  {
    name: "Loan Default Prediction for an NBFC",
    category: "Credit Risk Analytics",
    featured: true,
    problem: "A non-banking financial company needed to predict which applicants would default, to tighten risk assessment and speed up approvals.",
    approach: "EDA on two years of loan applications (CIBIL score, grade, term, home ownership), then built and compared classification models validated on the latest three months.",
    impact: "A scalable default-risk model with documented model selection to support loan disbursement decisions.",
    stack: ["Python", "Pandas", "scikit-learn", "Jupyter"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/DSW_CLASSIFICATION_TASK"}]
  },
  {
    name: "PackOpt Supply Chain Optimization Challenge",
    category: "Operations Analytics",
    featured: false,
    problem: "Choose box sizes across 10 datasets to minimise packaging cost under demand and constraint rules.",
    approach: "Competed with training data from 2022–2024, validating submissions against the constraint checker and scoring scripts.",
    impact: "Hands-on operations research applied to packaging and supply chain cost.",
    stack: ["Python", "Optimization"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/packopt_RSW"}]
  },
  {
    name: "CoolRoute (iOS)",
    category: "Hackathon · sunhacks 2026",
    featured: false,
    problem: "Built at sunhacks 9.0, Arizona State University's largest student-run hackathon (November 2026).",
    approach: "Native iOS app prototype built during the hackathon weekend.",
    impact: "Hackathon build; details in the repository.",
    stack: ["Swift", "iOS"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/sunhacks-coolroute-ios"}]
  },
  {
    name: "Medical AI Assistant",
    category: "GenAI · Healthcare",
    featured: false,
    problem: "Health information is scattered and hard for non-experts to interpret.",
    approach: "Flask app on Google Gemini with a symptom-based diagnosis assistant, a medicine encyclopedia, medical image analysis (X-ray, skin) and a chatbot.",
    impact: "One multi-feature health companion built on a single LLM API.",
    stack: ["Python", "Flask", "Gemini API", "SQLite"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/Medical-AI-Assistant-main"}]
  },
  {
    name: "Dynamic Pricing Engine",
    category: "Pricing · Deep Learning",
    featured: false,
    problem: "E-commerce sellers need prices that respond to demand.",
    approach: "Deep-learning system that models demand signals and price elasticity to recommend optimal prices.",
    impact: "Demand-aware pricing recommendations for sellers; the approach is published in JECRA (2025).",
    stack: ["Python", "TensorFlow", "Pandas"],
    links: [
      {label: "GitHub", url: "https://github.com/RSW1511/price_optimization_ondc"},
      {label: "Paper", url: "https://www.alborearpress.com/jecra/p/Jan25/JECRA11.pdf"}
    ]
  },
  {
    name: "Tag-Based Recommendation Engine",
    category: "Recommendation Systems",
    featured: false,
    problem: "Product owners need recommendations they can explain and tune.",
    approach: "Django recommender built on product tags with a modular, explainable design.",
    impact: "Transparent recommendations that non-technical owners can adjust; the engine design is published in JECRA (2025).",
    stack: ["Python", "Django"],
    links: [
      {label: "GitHub", url: "https://github.com/RSW1511/recommendation-engine"},
      {label: "Paper", url: "https://www.alborearpress.com/jecra/p/Jan25/JECRA11.pdf"}
    ]
  },
  {
    name: "Violence & Incident Detection",
    category: "Computer Vision · Safety",
    featured: false,
    problem: "Security teams cannot watch every camera feed for fights, fires or crashes.",
    approach: "Image-text similarity model that detects 16+ scenarios from configurable text labels, with a Streamlit demo.",
    impact: "Adapts to new incident types by adding a text label, without retraining.",
    stack: ["Python", "Deep Learning", "OpenCV", "Streamlit"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/Violence-detection1"}]
  },
  {
    name: "Document Forgery Detection",
    category: "Hackathon Winner · ML + Blockchain",
    featured: false,
    problem: "Institutions struggle to verify that documents are authentic.",
    approach: "Machine learning to flag tampering, combined with blockchain records to validate provenance.",
    impact: "Won the hackathon.",
    stack: ["Machine Learning", "Blockchain"],
    links: []
  },
  {
    name: "WhatsApp Chat Analyzer",
    category: "NLP · Analytics",
    featured: false,
    problem: "Group chats hold behavioural data that is hard to read at a glance.",
    approach: "Machine learning and NLP analysis of exported WhatsApp chats.",
    impact: "Turns raw chat logs into readable insights.",
    stack: ["Python", "Pandas", "NLP"],
    links: [{label: "GitHub", url: "https://github.com/RSW1511/Chat_Analyzer-using-ML"}]
  }
];

export const leadership = [
  {title: "2x Hackathon Organizer", detail: "Organized two student hackathons."},
  {title: "Hackathon Winner", detail: "Document Forgery Detection, combining ML and blockchain to validate document provenance."},
  {title: "Team Lead, IEEE-published project", detail: "Led the C3 project team from idea to publication at IEEE ICCSAI 2025."},
  {title: "sunhacks 9.0 Participant", detail: "Built the CoolRoute iOS app at ASU's largest student-run hackathon (Nov 2026)."},
  {title: "Mentor & Trainer", detail: "Mentored campus startup teams and trained student and industry teams with user guides."}
];

export const certifications = [
  {name: "Lean Six Sigma Green Belt", issuer: "W. P. Carey School of Business, ASU", year: "2026"},
  {name: "AWS Academy Graduate: Machine Learning Foundations", issuer: "Amazon Web Services", year: "2023"},
  {name: "Own Generative AI Model", issuer: "NxtWave", year: "2023"},
  {name: "AWS Academy Graduate: Data Analytics", issuer: "Amazon Web Services", year: "2022"}
];

export const chatConfig = {
  suggestedQuestions: [
    "What does Rohan do best?",
    "Tell me about the IEEE publication.",
    "What did he build at Patriot Enterprises?",
    "Is he open to full-time roles?"
  ]
};
