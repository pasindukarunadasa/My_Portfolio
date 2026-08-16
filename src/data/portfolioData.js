export const personalDetails = {
  name: "Pasindu Maduranga",
  shortName: "Pasindu.dev",
  title: "Management & Information Technology Undergraduate",
  tagline: "Bridging Strategic Management & Software Engineering",
  roles: [
    "MIT Undergraduate",
    "Tech Enthusiast",
    "Aspiring Business Analyst",
    "Software Developer"
  ],
  bio: "2nd-year undergraduate pursuing a BSc. (Hons) in Management & Information Technology at the University of Kelaniya. Eager to combine strategic management insight with modern software development to build efficient, real-world digital solutions.",
  institution: "University of Kelaniya",
  faculty: "Faculty of Science",
  department: "Department of Industrial Management",
  degree: "BSc (Hons) in Management and Information Technology (Reading)",
  academicPeriod: "2025 - 2029",
  currentYear: "2nd Year Undergraduate",
  location: "Samansirigama, Rathganga, Kudawa, Ratnapura, Sri Lanka",
  email: "pasindukarunadasa@gmail.com",
  phone: "+94 76 600 3262",
  phoneRaw: "0766003262",
  address: "736/H/1, Samansirigama, Rathganga, Kudawa, Ratnapura",
  avatarUrl: "/photo.jpeg",
  cvUrl: "/Pasindu_Maduranga_CV.pdf",
  github: "https://github.com/Pasindukarunadasa",
  linkedin: "https://www.linkedin.com/in/pasindu-maduranga-b31634348",
  languages: [
    { name: "English", level: "Professional Proficiency" },
    { name: "Sinhala", level: "Native Proficiency" }
  ],
  memberships: [
    "Member of Samansirigama Lion Youth Club (Active Community Campaigns)"
  ],
  references: [
    {
      name: "Janaka Wijayanayake",
      title: "Senior Professor",
      organization: "Department of Industrial Management, University of Kelaniya",
      phone: "071 974 2124",
      email: "janaka@kln.ac.lk"
    },
    {
      name: "Lahiru Gayashan",
      title: "Agriculture Advising Officer",
      organization: "D.R Industries (Pvt) Ltd",
      phone: "076 696 1834",
      email: "lahirugayashan100@gmail.com"
    }
  ]
};

export const skillsData = {
  categories: ["All", "Programming & Tech", "Management & Strategy", "Tools & Platforms", "Soft Skills"],
  skills: [
    { name: "JavaScript", category: "Programming & Tech", level: 80, icon: "Code2" },
    { name: "React.js", category: "Programming & Tech", level: 75, icon: "Atom" },
    { name: "Node.js", category: "Programming & Tech", level: 70, icon: "Server" },
    { name: "HTML5 / CSS3", category: "Programming & Tech", level: 90, icon: "Layout" },
    { name: "SQL & Databases", category: "Programming & Tech", level: 75, icon: "Database" },
    { name: "C++ Programming", category: "Programming & Tech", level: 70, icon: "Cpu" },
    { name: "Java (Basic)", category: "Programming & Tech", level: 65, icon: "Coffee" },
    { name: "Object-Oriented Programming (OOP)", category: "Programming & Tech", level: 80, icon: "Box" },
    
    { name: "IT Project Management", category: "Management & Strategy", level: 85, icon: "FolderKanban" },
    { name: "Business Analysis", category: "Management & Strategy", level: 80, icon: "TrendingUp" },
    { name: "Systems Analysis & Design", category: "Management & Strategy", level: 80, icon: "Workflow" },
    { name: "Operations Strategy", category: "Management & Strategy", level: 75, icon: "Target" },
    { name: "Trello Agile Workflows", category: "Management & Strategy", level: 85, icon: "CheckSquare" },
    
    { name: "Git & GitHub", category: "Tools & Platforms", level: 80, icon: "GitBranch" },
    { name: "VS Code", category: "Tools & Platforms", level: 85, icon: "Terminal" },
    { name: "Salesforce / Trailhead", category: "Tools & Platforms", level: 65, icon: "Cloud" },
    { name: "MS Office Suite", category: "Tools & Platforms", level: 90, icon: "FileText" },

    { name: "Teamwork & Collaboration", category: "Soft Skills", level: 95, icon: "Users" },
    { name: "Problem Solving & Logic", category: "Soft Skills", level: 90, icon: "Brain" },
    { name: "Communication Skills", category: "Soft Skills", level: 85, icon: "MessageSquare" },
    { name: "Community Leadership", category: "Soft Skills", level: 85, icon: "Award" }
  ]
};

export const educationData = [
  {
    period: "2025 - 2029 (Current)",
    title: "BSc (Hons) in Management and Information Technology",
    status: "2nd Year Undergraduate",
    institution: "University of Kelaniya",
    department: "Department of Industrial Management, Faculty of Science",
    description: "Specializing in bridging modern information communication technology with business and management practices. Coursework includes Programming, Systems Analysis, Project Management, Database Systems, and Operations Strategy.",
    highlights: ["2nd Year Student", "IM Student Community Member", "Project Management & Systems Focus"],
    current: true
  },
  {
    period: "2022 - 2024",
    title: "G.C.E. Advanced Level",
    status: "Completed",
    institution: "Ratnapura St. Aloysius' College",
    department: "Physical Science / Technology Stream",
    description: "Successfully completed G.C.E. A/L examinations with strong foundation in Mathematics, Physics, and IT concepts.",
    highlights: ["Advanced Mathematics Foundation", "Logical Reasoning", "University Qualification"],
    current: false
  },
  {
    period: "2021",
    title: "G.C.E. Ordinary Level",
    status: "Completed",
    institution: "Ratnapura Mihindu College",
    department: "General Education",
    description: "Passed G.C.E. O/L examinations with High Distinctions across Core Subjects, Science, and Information Technology.",
    highlights: ["High Distinction Grades", "Foundation in IT"],
    current: false
  }
];

export const projectsData = [
  {
    id: "dasher-dapper",
    title: "Dasher Dapper",
    subtitle: "2D Side-Scrolling Runner Game",
    category: "Software & Games",
    tags: ["C++", "Game Architecture", "OOP", "2D Physics"],
    description: "Developed a simple, fast-paced 2D side-scrolling runner game using core C++ programming principles. Features single-button jump controls, animated obstacle generation, and real-time collision detection.",
    fullDetails: "Dasher Dapper tests player reflexes as they control a character running through dynamic environments, dodging flying hazards with precise single-button timing. Built as a hands-on demonstration of C++ object-oriented principles, game loop management, and memory efficiency.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/Pasindukarunadasa",
    demo: "#",
    badge: "C++ Game"
  },
  {
    id: "eprescription-system",
    title: "E-Prescription System",
    subtitle: "Hospital Medical Management Portal",
    category: "Web & Systems",
    tags: ["Java", "SQL", "OOP", "Database Systems"],
    description: "A digital prescription management system built for healthcare professionals. Enables doctors to create, store, and lookup patient prescriptions electronically, cutting patient wait times and boosting hospital workflow.",
    fullDetails: "Designed to replace paper-based prescriptions with a secure, centralized database interface. Doctors can issue digital prescriptions in seconds, view medical histories, and streamline pharmacy pickup procedures.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/Pasindukarunadasa",
    demo: "#",
    badge: "Healthcare Tech"
  },
  {
    id: "agile-task-workspace",
    title: "Agile Project & Task Workspace",
    subtitle: "Interactive Team Collaboration Board",
    category: "Management & IT",
    tags: ["React", "JavaScript", "Tailwind CSS", "Trello Workflows"],
    description: "An intuitive web application for managing agile sprints, task delegation, and progress visualization inspired by modern project management frameworks and Trello board methodology.",
    fullDetails: "Built to demonstrate practical application of IT Project Management concepts learned at University of Kelaniya. Features drag-and-drop task stages, deadline badges, priority filters, and team status metrics.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/Pasindukarunadasa",
    demo: "#",
    badge: "Agile PM Tool"
  },
  {
    id: "smart-inventory-analyzer",
    title: "Smart Supermarket Inventory Model",
    subtitle: "Demand & Supply Chain System Design",
    category: "Management & IT",
    tags: ["Systems Analysis", "SQL", "Operations Strategy", "Data Modeling"],
    description: "A comprehensive systems analysis & database model designed for retail inventory tracking, stock alerts, and automated re-ordering.",
    fullDetails: "Created as part of Industrial Management coursework. Analyzes retail inventory flows, models entity relationships (ERD), and provides SQL queries for low-stock triggers and supplier performance reports.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/Pasindukarunadasa",
    demo: "#",
    badge: "Systems Design"
  }
];

export const certificatesData = [
  {
    id: "pm-foundation",
    title: "Foundation of Project Management",
    issuer: "Simplilearn SkillUp",
    date: "5th August 2026",
    code: "10559580",
    pdfUrl: "/certificates/foundation-of-project-management.pdf",
    badgeColor: "from-blue-500 to-cyan-500",
    description: "Mastered core project lifecycle stages, scope management, risk mitigation, and team coordination strategies.",
    skillsCovered: ["Project Lifecycle", "Scope & Budgeting", "Risk Planning", "Stakeholder Management"]
  },
  {
    id: "ba-basics",
    title: "Business Analysis Basics",
    issuer: "Simplilearn SkillUp",
    date: "5th August 2026",
    code: "10559120",
    pdfUrl: "/certificates/business-analysis-basics.pdf",
    badgeColor: "from-emerald-500 to-teal-500",
    description: "Gained expertise in business requirement elicitation, process modeling, SWOT analysis, and solution validation.",
    skillsCovered: ["Requirements Gathering", "Process Modeling", "SWOT & GAP Analysis", "Business Strategy"]
  },
  {
    id: "trello-foundations",
    title: "Trello Foundations for Teams and Projects",
    issuer: "Alison (CPD Certified)",
    date: "5th August 2026",
    code: "8003-60011701",
    verifyUrl: "https://alison.com/verify/5909d4d7fe",
    pdfUrl: "/certificates/trello-foundations.pdf",
    badgeColor: "from-cyan-500 to-indigo-500",
    description: "Certification in visual task management, Kanban board configuration, team automation, and project tracking.",
    skillsCovered: ["Agile Kanban Boards", "Team Automation", "Task Workflow Optimization", "Project Tracking"]
  }
];
