/* ============================================================
   PORTFOLIO CONFIG — Pravesh Jain
   Built from Resume_Pravesh_Jain.pdf (July 2026).
   Projects + contribution graph come LIVE from GitHub.
   ============================================================ */
window.CONFIG = {
  name: "Pravesh Jain",
  role: "AI ML Engineer",
  githubUsername: "praveshjainnn",
  leetcodeUsername: "praveshjain",

  tagline: "I can code until I find a solution — giving up isn't an option. AI isn't just a skill for me; it's the one thing I genuinely enjoy and feel connected to.",

  email: "praveshjain553@gmail.com",

  location: "Pune, Maharashtra, India",
  currentRole: "Technical Lead — AI & Software @ YuktiX",
  education: "B.Tech AI & Data Science, Vishwakarma University (CGPA 9.1/10) · 2024–2028",

  links: {
    resume:     "assets/Resume_Pravesh_Jain.pdf",
    github:     "https://github.com/praveshjainnn",
    linkedin:   "https://www.linkedin.com/in/pravesh-jain-bb2b59320/",
    leetcode:   "https://leetcode.com/u/praveshjain/",

    codeforces: "https://codeforces.com/profile/praveshjainn",
    peerlist:   "https://peerlist.io/praveshjain553",
    buymeacoffee: "https://buymeacoffee.com/Praveshjainnn",
    x: "", medium: "", website: ""
  },

  /* ---- Skills (languages auto-detected from GitHub are shown above these) ---- */
  tools: [
    "PyTorch", "TensorFlow", "Scikit-learn", "LangChain", "Ollama",
    "Model Context Protocol (MCP)", "FastAPI", "Docker", "Flutter",
    "NumPy · Pandas", "OpenBCI / EEG", "Power BI", "Git & GitHub", "REST APIs"
  ],
  domains: [
    "Machine Learning", "Deep Learning", "Computer Vision", "NLP",
    "Generative AI & LLMs", "RAG", "Reinforcement Learning",
    "Agentic AI Systems", "Blockchain Analytics", "Healthcare AI", "BCI / EEG Signal Processing"
  ],

  /* ---- Experience (from resume) ---- */
  experience: [
    {
      role: "Technical Lead — AI & Software",
      org: "YuktiX", where: "Remote, India", when: "Jul 2025 — Present",
      points: [
        "Shipped a cross-platform Flutter app (iOS/Android) from ideation to production, serving 100+ active users end-to-end.",
        "Built AI multi-modal plagiarism detection (text, image, video) improving verification accuracy by ~30%.",
        "Leading NeuroSense — a low-cost EEG brain-computer interface for paralysis-affected individuals, with real-time multilingual speech output.",
        "Designed neural-triggered emergency alerts with <1s latency across a cross-functional team of 6."
      ]
    },
    {
      role: "Data Science Head",
      org: "A.S.T.R.A Club, Vishwakarma University", where: "Pune, India", when: "Jul 2025 — Present",
      points: [
        "Own architecture & delivery of AI projects across teams of 5–8 spanning ML, software and systems design.",
        "Conducted 10+ workshops on ML fundamentals and deep learning; drive reviews, roadmaps and mentoring."
      ]
    },
    {
      role: "Hardware Engineering Intern",
      org: "Defence Drone Project, Vishwakarma University", where: "Pune, India", when: "Jul 2024 — Dec 2024",
      points: [
        "Hardware team member on a security & high-payload drone commissioned by RTN, HQ Southern Command; component design and systems integration."
      ]
    }
  ],

  /* ---- Research Publications & Patent (from resume) ---- */
  research: [
    {
      type: "Patent",
      title: "NeuroSense: AI-Based Brain Signal Communication System with Digital EEG Headset",
      venue: "Indian Patent — Application No. 202621058494",
      desc: "Filed patent for a low-cost EEG headset + AI system enabling brain-signal communication for paralysis-affected individuals.",
      icon: "🧠"
    },
    {
      type: "Publication",
      title: "Adaptive Transaction Fee Prediction for Bitcoin Mempool Optimization",
      venue: "ICITSC FusionX 2025",
      desc: "Explainable AI model using multi-feature analysis and RAG achieving 97% accuracy on live mempool prediction.",
      icon: "📄"
    },
    {
      type: "Publication",
      title: "Dynamic Pricing & Inventory Optimization for Perishable Products Using Hybrid ML–Markov Model",
      venue: "Vishwakarma University",
      desc: "Hybrid ML + Markov Decision Process framework for perishable retail — reducing wastage, improving profitability.",
      icon: "📄"
    },
    {
      type: "Publication",
      title: "Smart Computing for Sustainable Development: A Mathematical & Computational Approach",
      venue: "Vishwakarma University",
      desc: "Multi-objective optimization combining ML, mathematical modeling and IoT for smart-infrastructure energy efficiency.",
      icon: "📄"
    }
  ],

  /* ---- Achievements ---- */
  achievements: [
    { text: "TrustAI Ideathon 2026 — National Finalist (India AI Impact Summit, IIIT)", icon: "🏆" },
    { text: "Smart India Hackathon (SIH) 2025 — Finalist", icon: "🚀" },
    { text: "Published at ICITSC FusionX 2025", icon: "📚" },
    { text: "Indian patent filed — NeuroSense (App. No. 202621058494)", icon: "⚖️" }
  ],

  /* ---- Certifications (reputable only) ---- */
  certifications: [
    { title: "Machine Learning I", issuer: "Columbia University", year: "2025", icon: "🎓", url: "" },
    { title: "Mastering Data Structures & Algorithms in C/C++", issuer: "Udemy", year: "2025", icon: "🧩", url: "" },
    { title: "Software Engineering Job Simulation", issuer: "J.P. Morgan (Forage)", year: "2025", icon: "🏦", url: "" },
    { title: "Technology Job Simulation", issuer: "Deloitte Australia (Forage)", year: "2025", icon: "💼", url: "" }
  ],

  /* ---- Featured projects (curated "best of" — shown as big cards) ----
     match: GitHub repo name (case-insensitive) to pull live stars/desc/links.
     live:  deployed URL (overrides repo homepage). cover: custom image path/URL
     (leave "" to auto-screenshot the live site, or generate art from the name). */
  featuredProjects: [
    {
      match: "CollabAI",
      title: "CollabAI",
      desc: "Real-time AI-powered collaboration platform — deployed and live.",   // <-- EDIT: 1-line pitch
      tech: ["TypeScript", "React", "Node.js"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "Organ-Ease",
      title: "Organ-Ease",
      desc: "Platform streamlining organ-donation coordination between donors, recipients and hospitals.",  // <-- EDIT
      tech: ["TypeScript", "React"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "secura-by-praveshjain",
      title: "Secura",
      desc: "Security-focused web application — deployed and live.",   // <-- EDIT
      tech: ["TypeScript"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "Dhaga-.-Thread",
      title: "Dhaga (Thread)",
      desc: "Full-stack web app built with EJS and Node.js — deployed and live.",  // <-- EDIT
      tech: ["EJS", "Node.js", "JavaScript"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "Horizan",
      title: "Horizan",
      desc: "Deployed front-end web experience built with HTML/CSS/JS.",  // <-- EDIT
      tech: ["HTML", "CSS", "JavaScript"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "",                       // <-- set repo name if on GitHub
      title: "NeuroSense — EEG Brain-Computer Interface",
      desc: "Low-cost 8-channel OpenBCI-based BCI for paralysis-affected individuals: intent & emotion classification with real-time multilingual speech output. Indian patent filed (202621058494).",
      tech: ["Python", "PyTorch", "OpenBCI", "Signal Processing", "NLP"],
      live: "", cover: "", status: "Patent Filed"
    },
    {
      match: "",                       // <-- set repo name
      title: "Adaptive Bitcoin Mempool Fee Prediction",
      desc: "RAG + multi-feature ML framework for Bitcoin fee optimization — 97% accuracy on live mempool data, <0.5s latency. Published at ICITSC FusionX 2025.",
      tech: ["Python", "RAG", "ML", "Data Structures"],
      live: "", cover: "", status: "Published"
    },
    {
      match: "",                       // <-- set repo name
      title: "LinkedIn Content Creator Pro — Agentic AI",
      desc: "Fully agentic MCP application orchestrating 5 specialist AI tools with a zero-human-intervention daily pipeline. Local-first via Llama 3.2 + Ollama; 1-command Docker deploy.",
      tech: ["FastAPI", "MCP", "Llama 3.2", "Ollama", "Docker"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "",                       // <-- set repo name
      title: "Brain Tumor Detection & Classification",
      desc: "CNN + ResNet50 transfer-learning pipeline classifying brain MRI scans (Glioma, Meningioma, Pituitary, No Tumor) at ~95% accuracy — +7.5pp over baseline.",
      tech: ["PyTorch", "ResNet50", "CNN", "Computer Vision"],
      live: "", cover: "", status: "All Systems Operational"
    },
    {
      match: "",                       // <-- set repo name
      title: "MSMEs Analytics Portal with AI Agents",
      desc: "Analytics portal with AI-agent workflows for MSMEs — NLP query resolution and automated report generation over REST APIs.",
      tech: ["Python", "NLP", "AI Agents", "REST APIs"],
      live: "", cover: "", status: "All Systems Operational"
    }
  ],

  hideRepos: [ "praveshjainnn" ],
  pinnedRepos: [],
  showForks: false
};
