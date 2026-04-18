export const USES_HEADER = {
  eyebrow: "// SYSTEM INVENTORY",
  title: "ARSENAL",
  description: "A curated manifest of the hardware, software, and everyday carry that I use to design and build products.",
};

export const HARDWARE_SECTION = {
  eyebrow: "01. HARDWARE",
  title: "MY WORKSTATION",
  description: "I focus on using high-end, performance-driven gear. My setup revolves around a reliable laptop, supported by thoughtfully selected peripherals to keep the workflow smooth and uninterrupted. Each component is picked for comfort, cohesive design, and dependable performance.",
};

import mobileImg from "@/assets/mobile.png";
import laptopImg from "@/assets/laptop.png";
import mobileImg2 from "@/assets/mobile2.png";
import laptopImg2 from "@/assets/laptop2.png";
import headphonesImg from "@/assets/headphones.png";
import keyboardMouseImg from "@/assets/keyboard-mouse.png";

export type HardwareItem = {
  name: string;
  description?: string;
  purpose?: string;
  tag?: string;
  gradient?: string;
  image?: string;
  size?: string;
};

export const HARDWARE_ITEMS: HardwareItem[] = [
  {
    name: "Moto Edge 60",
    purpose: "Primary mobile device for app testing, custom development, and daily productivity across different scenarios.",
    image: mobileImg,
  },
  {
    name: "Redmi Note 7",
    purpose: "Secondary device for testing custom ROMs, experimental builds, and isolated application testing.",
    image: mobileImg2,
  },
  {
    name: "Lenovo Legion 540",
    purpose: "Primary workstation for intensive coding, compilation, debugging, and resource-heavy development tasks.",
    image: laptopImg,
  },
  {
    name: "Lenovo IdeaPad Slim 3",
    purpose: "Portable secondary laptop for light development, educational content, and on-the-go learning.",
    image: laptopImg2,
  },
  {
    name: "Marshall Major 4",
    purpose: "Wireless headphones for focused work sessions with noise cancellation and high-quality audio.",
    image: headphonesImg,
  },
  {
    name: "Dell KM3322W",
    purpose: "Primary input peripherals for coding sessions with wireless freedom and minimal desk clutter.",
    image: keyboardMouseImg,
  },
];
export const SOFTWARE_SECTION = {
  eyebrow: "02. SOFTWARE",
  title: "DEV TOOLS",
  description: "A highly optimized, blazingly fast software stack. I rely heavily on IntelliJ and VS Code for primary development, Arc for fluid browsing, and an ensemble of productivity tools. My digital workspace is strictly curated — if an app doesn't serve a critical function or sparks joy with its UI, it doesn't stay.",
};

export const SOFTWARE_ITEMS = [
  { initials: "VS", name: "VS Code", description: "Primary IDE (React / Frontend)", image: "https://www.google.com/s2/favicons?sz=256&domain_url=code.visualstudio.com" },
  { initials: "IN", name: "IntelliJ IDEA", description: "Java & Spring Boot Development", image: "https://www.google.com/s2/favicons?sz=256&domain_url=jetbrains.com" },
  { initials: "CU", name: "Cursor", description: "AI-assisted coding", image: "https://www.google.com/s2/favicons?sz=256&domain_url=cursor.com" },
  { initials: "PO", name: "Postman", description: "API Testing & Debugging", image: "https://www.google.com/s2/favicons?sz=256&domain_url=postman.com" },
  { initials: "DO", name: "Docker", description: "Containerization", image: "https://www.google.com/s2/favicons?sz=256&domain_url=docker.com" },
  { initials: "MY", name: "MySQL", description: "Relational Database", image: "https://www.google.com/s2/favicons?sz=256&domain_url=mysql.com" },
  { initials: "GI", name: "GitHub", description: "Code Hosting & CI/CD", image: "https://www.google.com/s2/favicons?sz=256&domain_url=github.com" },
  { initials: "VE", name: "Vercel", description: "Frontend Deployment", image: "https://www.google.com/s2/favicons?sz=256&domain_url=vercel.com" },
  { initials: "FI", name: "Figma", description: "UI/UX Design Reference", image: "https://www.google.com/s2/favicons?sz=256&domain_url=figma.com" },
  { initials: "OB", name: "Obsidian", description: "Second Brain / Thinking", image: "https://www.google.com/s2/favicons?sz=256&domain_url=obsidian.md" },
  { initials: "NO", name: "Notion", description: "Docs & Project Org", image: "https://www.google.com/s2/favicons?sz=256&domain_url=notion.so" },
  { initials: "AR", name: "Arc", description: "Focused Browsing", image: "https://www.google.com/s2/favicons?sz=256&domain_url=arc.net" },
  { initials: "ND", name: "Node.js", description: "JavaScript Runtime", image: "https://www.google.com/s2/favicons?sz=256&domain_url=nodejs.org" },
  { initials: "RE", name: "React", description: "UI Library", image: "https://www.google.com/s2/favicons?sz=256&domain_url=react.dev" },
  { initials: "TW", name: "Tailwind CSS", description: "Utility Styling", image: "https://www.google.com/s2/favicons?sz=256&domain_url=tailwindcss.com" },
  { initials: "TS", name: "TypeScript", description: "Typed JavaScript", image: "https://www.google.com/s2/favicons?sz=256&domain_url=typescriptlang.org" },
  { initials: "PG", name: "PostgreSQL", description: "Advanced Database", image: "https://www.google.com/s2/favicons?sz=256&domain_url=postgresql.org" },
  { initials: "RD", name: "Redis", description: "In-Memory Cache", image: "https://www.google.com/s2/favicons?sz=256&domain_url=redis.io" },
  { initials: "SU", name: "Supabase", description: "BaaS Platform", image: "https://www.google.com/s2/favicons?sz=256&domain_url=supabase.com" },
  { initials: "NG", name: "Nginx", description: "Web Server / Proxy", image: "https://www.google.com/s2/favicons?sz=256&domain_url=nginx.org" },
  { initials: "UB", name: "Ubuntu", description: "Operating System", image: "https://www.google.com/s2/favicons?sz=256&domain_url=ubuntu.com" },
  { initials: "NV", name: "Neovim", description: "Terminal Editor", image: "https://www.google.com/s2/favicons?sz=256&domain_url=neovim.io" },
  { initials: "OZ", name: "Oh My Zsh", description: "Shell Framework", image: "https://www.google.com/s2/favicons?sz=256&domain_url=ohmyz.sh" },
  { initials: "AL", name: "Alacritty", description: "Terminal Emulator", image: "https://www.google.com/s2/favicons?sz=256&domain_url=alacritty.org" },
];

export const INTEGRATIONS_SECTION = {
  eyebrow: "03. INTEGRATIONS",
  title: "AI & SOCIALS",
  description: "Beyond bare metal and development tools, these are the platforms powering my daily workflows. I leverage advanced LLMs for rapid prototyping, reasoning, and context analysis, while staying connected across professional design networks.",
};

export const INTEGRATIONS_ITEMS = [
  { initials: "CH", name: "ChatGPT", description: "AI Assistant", image: "https://www.google.com/s2/favicons?sz=256&domain_url=chatgpt.com" },
  { initials: "CL", name: "Claude", description: "Advanced Reasoning", image: "https://www.google.com/s2/favicons?sz=256&domain_url=claude.ai" },
  { initials: "GE", name: "Gemini", description: "Multimodal AI", image: "https://www.google.com/s2/favicons?sz=256&domain_url=gemini.google.com" },
  { initials: "HU", name: "Hugging Face", description: "AI Models", image: "https://www.google.com/s2/favicons?sz=256&domain_url=huggingface.co" },
  { initials: "SP", name: "Spotify", description: "Audio Streaming", image: "https://www.google.com/s2/favicons?sz=256&domain_url=spotify.com" },
  { initials: "X", name: "X", description: "Tech Twitter", image: "https://www.google.com/s2/favicons?sz=256&domain_url=x.com" },
  { initials: "LI", name: "LinkedIn", description: "Professional Network", image: "https://www.google.com/s2/favicons?sz=256&domain_url=linkedin.com" },
  { initials: "PE", name: "Peerlist", description: "Developer Network", image: "https://www.google.com/s2/favicons?sz=256&domain_url=peerlist.io" },
  { initials: "AW", name: "AWS", description: "Cloud Infrastructure", image: "https://www.google.com/s2/favicons?sz=256&domain_url=aws.amazon.com" },
  { initials: "CF", name: "Cloudflare", description: "CDN & Security", image: "https://www.google.com/s2/favicons?sz=256&domain_url=cloudflare.com" },
  { initials: "DI", name: "Discord", description: "Community Platform", image: "https://www.google.com/s2/favicons?sz=256&domain_url=discord.com" },
  { initials: "SO", name: "Stack Overflow", description: "Developer Knowledge", image: "https://www.google.com/s2/favicons?sz=256&domain_url=stackoverflow.com" },
];
