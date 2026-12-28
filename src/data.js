export const profile = {
  name: "Nicholas Soffee",
  initials: "ns",
  role: "Full Stack & AI Engineer",
  location: "Working remotely worldwide",
  photo: `${import.meta.env.BASE_URL}nicholas.png`,
  email: "hello@nicholassoffee.com",
  years: 10,
};

export const tools = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI",
  "PostgreSQL", "MongoDB", "AWS", "Docker", "Kubernetes",
  "LangChain", "PyTorch", "OpenAI / Claude APIs", "Vector DBs",
];

export const experience = [
  {
    period: "2022 — Present",
    title: "Lead AI Engineer",
    company: "Freelance / Consulting",
    location: "Remote",
    summary: "Design and build AI-powered products for startups and enterprises, from first prototype to production.",
    highlights: [
      "Built LLM assistants, AI agents and RAG systems used by thousands of users every day",
      "Lead small engineering teams and set architecture, code quality and delivery standards",
      "Cut inference costs through model selection, caching and prompt optimisation",
    ],
    stack: ["Python", "LangChain", "OpenAI / Claude APIs", "Vector DBs", "Next.js", "AWS"],
  },
  {
    period: "2019 — 2022",
    title: "Senior Full Stack Engineer",
    company: "Tech Startup",
    location: "Remote",
    summary: "Core engineer on a fast-growing SaaS platform, owning features across frontend, backend and infrastructure.",
    highlights: [
      "Rebuilt the web app in React and TypeScript, improving load time and developer speed",
      "Designed scalable REST and GraphQL APIs and microservices on Node.js",
      "Introduced CI/CD, containerisation and monitoring with Docker and Kubernetes",
    ],
    stack: ["React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "Kubernetes"],
  },
  {
    period: "2017 — 2019",
    title: "Full Stack Developer",
    company: "Software Agency",
    location: "Hybrid",
    summary: "Delivered web applications and e-commerce platforms for clients across finance, retail and healthcare.",
    highlights: [
      "Shipped 30+ client projects from requirements to launch",
      "Built data pipelines and the first machine learning features for client analytics",
      "Mentored junior developers and ran code reviews",
    ],
    stack: ["React", "Node.js", "Python", "Django", "MongoDB", "AWS"],
  },
  {
    period: "2015 — 2017",
    title: "Software Developer",
    company: "Digital Studio",
    location: "On-site",
    summary: "Started my career building websites, internal tools and APIs.",
    highlights: [
      "Developed responsive websites and admin dashboards",
      "Built backend services and integrations with third-party APIs",
    ],
    stack: ["JavaScript", "PHP", "MySQL", "jQuery"],
  },
];

export const services = [
  {
    title: "Full Stack Development",
    text: "End-to-end web applications with React, Next.js, Node.js and Python: clean architecture, solid APIs and fast, responsive interfaces.",
  },
  {
    title: "AI & LLM Engineering",
    text: "Chatbots, AI agents, RAG pipelines and custom LLM integrations that connect AI models to your data and workflows.",
  },
  {
    title: "Machine Learning Solutions",
    text: "Model training, fine-tuning, computer vision and predictive analytics, taken from prototype to production.",
  },
  {
    title: "Cloud & DevOps",
    text: "Scalable infrastructure on AWS and GCP with Docker, Kubernetes and CI/CD, built for reliability and low cost.",
  },
];

// Add real client quotes here, e.g. { quote, name, role, initials }.
// The Testimonials section stays hidden while this list is empty.
export const testimonials = [];
