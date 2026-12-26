const config = {
  title: "Muhammad Zaid Mohsin | Software Engineer & AI Engineer",
  description: {
    long: "Muhammad Zaid Mohsin is a software engineer at 99 Technologies and CTO & co-founder of Anthrove. Explore his production SaaS work, healthcare AI product Meddixa, full-stack projects and research.",
    short: "Software engineer building production SaaS with TypeScript, React and NestJS, and AI systems with Python, FastAPI and LangChain.",
  },
  keywords: [
    "Muhammad Zaid Mohsin", "software engineer", "full-stack developer", "AI engineer",
    "99 Technologies", "ShipNest", "Anthrove", "Meddixa", "TypeScript", "React",
    "NestJS", "Python", "FastAPI", "PostgreSQL", "LangChain", "RAG", "Docker", "AWS",
  ],
  author: "Muhammad Zaid Mohsin",
  email: "zaidmohsin45@gmail.com",
  site: "https://portfolio-zaid457.vercel.app",
  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/zaidmohsin457/",
    github: "https://github.com/zaidmohsin457",
  },
};
export { config };
