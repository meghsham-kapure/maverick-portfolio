export const ABOUT = {
  heading: "MORE ABOUT ME",
  paragraphs: [
    "My journey began as a {highlight1} student driven by a persistent curiosity about how systems behave beneath the surface. I always wanted to understand the \"why\" behind technology, not just the \"how.\" During college, I explored machine learning, cloud platforms, and software development, gradually shaping a strong foundation in problem-solving and engineering principles.",
    "After graduating, I joined {highlight2} as a Junior Full Stack Developer. I moved deeper into backend engineering, fintech integrations, and microservice design. My work involves Java, Spring Boot, Node.js, React, and distributed systems, including building payment gateways and real-time analytics dashboards that serve millions of users. This helped me sharpen my engineering discipline and understand what real production software requires in terms of reliability, structure, and clarity.",
    "Outside my core work, I also enjoy {highlight3} and exploring new frameworks, tools, and cloud-native technologies. I believe great engineers never stop learning.",
  ],
  highlights: {
    highlight1: "Computer Engineering",
    highlight2: "TechBulls SoftTech",
    highlight3: "Full-stack development",
  },
};

export const STATS = [
  { value: 66, suffix: "M+", label: "Users Served", icon: "bi-people" },
  { value: 125, suffix: "K+", label: "Daily Transactions", icon: "bi-credit-card" },
  { value: 5000, label: "Records/sec Processed", icon: "bi-lightning", suffix: undefined },
  { value: 76, suffix: "%", label: "Latency Reduced", icon: "bi-speedometer2" },
  { value: 48, suffix: "%", label: "Faster Decisions", icon: "bi-graph-up-arrow" },
  { value: 40, suffix: "%", label: "Data Viz Improved", icon: "bi-bar-chart" },
  { value: 35, suffix: "%", label: "Sales Boost (POC)", icon: "bi-cart-check" },
  { value: 25, suffix: "%", label: "Decision Time Cut", icon: "bi-clock-history" },
];
export const SKILLS = [
  {
    category: "Languages",
    items: [
      { name: "Java", level: 90 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "C++", level: 65 },
    ],
  },
  {
    category: "Node Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 85 },
      { name: "Apache Kafka", level: 70 },
    ],
  },
  {
    category: "Spring Backend",
    items: [
      { name: "Spring Boot", level: 85 },
      { name: "Spring MVC", level: 80 },
      { name: "Spring Security", level: 75 },
      { name: "Spring Data JPA", level: 75 },
    ],
  },
  {
    category: "React Web",
    items: [
      { name: "React.js", level: 80 },
      { name: "Redux", level: 70 },
      { name: "React Router", level: 75 },
      { name: "Axios / Chart.js", level: 70 },
    ],
  },
  {
    category: "React Native",
    items: [
      { name: "React Native", level: 60 },
      { name: "Expo", level: 65 },
      { name: "Zustand", level: 70 },


    ],
  },
  {
    category: "Vanilla Web",
    items: [
      { name: "HTML & CSS", level: 80 },
      { name: "Tailwind CSS", level: 75 },
      { name: "JavaScript (DOM)", level: 75 },
      { name: "Bootstrap / ShadCN", level: 65 },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL / SQL", level: 85 },
      { name: "MongoDB", level: 70 },
      { name: "Apache Pinot", level: 65 },
    ],
  },
  {
    category: "DevOps & Tools",
    items: [
      { name: "Git / GitHub", level: 85 },
      { name: "Docker", level: 75 },
      { name: "CI/CD (GitHub Actions / Jenkins)", level: 70 },
      { name: "AWS / Vercel / Heroku", level: 65 },
    ],
  },
];
export const TECH_STACK = [
  { name: "JavaScript", icon: "bi-filetype-js", color: "#f7df1e" },
  { name: "TypeScript", icon: "bi-filetype-tsx", color: "#3178c6" },
  { name: "Java", icon: "bi-cup-hot-fill", color: "#f89820" },
  { name: "SQL", icon: "bi-database-fill", color: "#336791" },
  { name: "Bash", icon: "bi-terminal-fill", color: "#4eaa25" },

  { name: "React", icon: "bi-bootstrap-reboot", color: "#61dafb" },
  { name: "Next.js", icon: "bi-box", color: "#4b5563" }, // fixed
  { name: "HTML5", icon: "bi-filetype-html", color: "#e34c26" },
  { name: "CSS3", icon: "bi-filetype-css", color: "#264de4" },
  { name: "Tailwind CSS", icon: "bi-wind", color: "#38bdf8" },
  { name: "Material UI", icon: "bi-grid-3x3-gap-fill", color: "#007fff" },
  { name: "Framer Motion", icon: "bi-bezier", color: "#ff0055" },
  { name: "Chart.js", icon: "bi-bar-chart-fill", color: "#ff6384" },
  { name: "Redux Toolkit", icon: "bi-arrow-repeat", color: "#764abc" },
  { name: "Zustand", icon: "bi-diagram-3-fill", color: "#7c3aed" }, // fixed

  { name: "Node.js", icon: "bi-hexagon", color: "#5fa04e" },
  { name: "Express.js", icon: "bi-server", color: "#6b7280" }, // fixed
  { name: "Spring Boot", icon: "bi-leaf-fill", color: "#6db33f" },
  { name: "REST APIs", icon: "bi-plug-fill", color: "#0d6efd" },
  { name: "GraphQL", icon: "bi-share-fill", color: "#e535ab" },

  { name: "PostgreSQL", icon: "bi-database-fill", color: "#336791" },
  { name: "MongoDB", icon: "bi-database", color: "#47a248" },
  { name: "Redis", icon: "bi-lightning-fill", color: "#dc382d" },
  { name: "Apache Pinot", icon: "bi-pie-chart-fill", color: "#e25a1c" },
  { name: "MySQL", icon: "bi-database-fill", color: "#00758f" },

  { name: "Apache Kafka", icon: "bi-broadcast", color: "#c16d82ff" },
  { name: "RabbitMQ", icon: "bi-diagram-2-fill", color: "#ff6600" },

  { name: "Docker", icon: "bi-box-seam", color: "#2496ed" },
  { name: "Kubernetes", icon: "bi-diagram-3", color: "#326ce5" },
  { name: "AWS", icon: "bi-cloud-fill", color: "#ff9900" },
  { name: "Nginx", icon: "bi-hdd-network-fill", color: "#009639" },
  { name: "CI/CD", icon: "bi-arrow-repeat", color: "#0dcaf0" },

  { name: "Git", icon: "bi-git", color: "#f05033" },
  { name: "GitHub", icon: "bi-github", color: "#707c89ff" }, // fixed
  { name: "GitHub Actions", icon: "bi-play-circle-fill", color: "#2088ff" },
  { name: "Jenkins", icon: "bi-gear-wide-connected", color: "#d33833" },
  { name: "Postman", icon: "bi-send-fill", color: "#ff6c37" },
  { name: "VS Code", icon: "bi-code-square", color: "#007acc" },
  { name: "IntelliJ IDEA", icon: "bi-circle-half", color: "#2c2255" },
  { name: "DBeaver", icon: "bi-table", color: "#613d2b" },

  { name: "Vercel", icon: "bi-triangle-fill", color: "#374151" }, // fixed
  { name: "Heroku", icon: "bi-cloud-upload-fill", color: "#430098" },
  { name: "Netlify", icon: "bi-cloud-check-fill", color: "#00c7b7" },

  { name: "Microservices", icon: "bi-boxes", color: "#6c757d" },
  { name: "System Design", icon: "bi-diagram-3", color: "#6610f2" },
  { name: "Event-Driven Architecture", icon: "bi-lightning", color: "#fd7e14" },
  { name: "Authentication (JWT/OAuth)", icon: "bi-shield-lock-fill", color: "#198754" },

  { name: "Linux", icon: "bi-terminal-fill", color: "#4eaa25" },
  { name: "Shell Scripting", icon: "bi-terminal", color: "#adb5bd" }
];

export const INTERESTS = [
  { title: "Backend Systems", icon: "bi-server", color: "#10b981" },
  { title: "Debugging", icon: "bi-bug-fill", color: "#ef4444" },
  { title: "System Tweaking", icon: "bi-tools", color: "#fb923c" },
  { title: "Performance Tuning", icon: "bi-lightning-charge-fill", color: "#a855f7" },
  { title: "Linux & Terminal", icon: "bi-terminal-fill", color: "#38bdf8" },
  { title: "Exploring the Emerging Tech", icon: "bi-globe2", color: "#60a5fa" },
  { title: "Side Projects", icon: "bi-stack", color: "#06b6d4" },
  { title: "Custom ROMs", icon: "bi-android", color: "#34d399" },
];

export const TESTIMONIALS = [
  { text: "Built scalable backend services and contributed to improving application performance across multiple modules.", name: "Ankita Dodke", role: "Android Developer · TechBulls SoftTech", initials: "AD" },
  { text: "Effectively gathered and translated business requirements into technical solutions, ensuring smooth project delivery.", name: "Aditya Andulkar", role: "Senior Software Engineer · TechBulls SoftTech", initials: "AA" },
  { text: "Collaborated closely with backend teams to build responsive, high-performance user interfaces and ensure seamless integration with APIs.", name: "Asif Shaikh", role: "Senior Frontend Developer · TechBulls SoftTech", initials: "AS" },
  { text: "Demonstrated strong ownership and analytical thinking while handling client requirements. Delivered consistent results under tight timelines.", name: "Anit Naik", role: "Developer · NSquare Experts", initials: "AN" },
  { text: "Engineered backend services and pipelines that scaled cleanly across environments.", name: "Purushottam Deskhmukh", role: "Tech Lead · TechBulls SoftTech", initials: "RK" },
  { text: "A reliable engineer who pairs careful analysis with pragmatic delivery.", name: "Jitendra Vishwakarma", role: "Project Manager ·  NSquare Experts", initials: "JV" },
];
