import { CareerResult, UserProfile } from "@/types/career";

export function generateMockResult(profile: UserProfile): CareerResult {
  const domain = profile.domain || "Technology";
  const goal = profile.goal || "Software Developer";

  return {
    careerRecommendation: `Full-Stack ${domain} Developer`,
    justification: `Based on your interest in ${profile.interests || domain} and your goal of becoming a ${goal}, a full-stack development role offers the broadest career flexibility. Your strengths in ${profile.strengths || "problem-solving"} align perfectly with technical roles that require both analytical thinking and creative solutions.`,
    profileSummary: `A motivated learner with a background in ${profile.educationStatus || "Computer Science"}, passionate about ${profile.interests || domain}. Currently focused on building practical skills with ${profile.timeCommitment || "10-15 hours"} per week available for growth.`,
    strengths: [
      profile.strengths || "Analytical thinking",
      "Self-motivated learner",
      "Strong foundational knowledge",
      "Adaptable to new technologies",
    ],
    skillGaps: [
      "Production-level project experience",
      "System design & architecture patterns",
      "DevOps and deployment workflows",
      "Professional networking & collaboration",
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "Foundation (0–3 months)",
        skills: ["HTML/CSS mastery", "JavaScript fundamentals", "Git & version control", "Basic data structures"],
        tools: ["VS Code", "GitHub", "Chrome DevTools", "Terminal/CLI"],
        projects: ["Personal portfolio website", "Interactive quiz app", "API consumption project"],
        outcomes: ["Solid web fundamentals", "3 published projects on GitHub", "Basic problem-solving ability"],
      },
      {
        phase: "Phase 2",
        title: "Skill Building (3–6 months)",
        skills: ["React.js or Vue.js", "Node.js & Express", "Database design (SQL/NoSQL)", "REST API development"],
        tools: ["React", "Node.js", "PostgreSQL", "Postman"],
        projects: ["Task management app with auth", "Blog platform with CMS", "E-commerce product page"],
        outcomes: ["Full-stack project capability", "Understanding of client-server architecture", "Database design proficiency"],
      },
      {
        phase: "Phase 3",
        title: "Real-world Experience (6–12 months)",
        skills: ["Testing & QA", "CI/CD pipelines", "Cloud deployment", "Agile methodologies"],
        tools: ["Jest/Vitest", "Docker", "AWS/Vercel", "Jira"],
        projects: ["Open-source contribution", "Freelance client project", "Team collaboration project"],
        outcomes: ["Production deployment experience", "Collaborative coding skills", "Professional-grade code quality"],
      },
      {
        phase: "Phase 4",
        title: "Job & Advanced Growth (1+ year)",
        skills: ["System design", "Performance optimization", "Leadership & mentoring", "Specialized domain expertise"],
        tools: ["Kubernetes", "Redis", "Monitoring tools", "Architecture tools"],
        projects: ["Scalable SaaS product", "Technical blog/content", "Community teaching"],
        outcomes: ["Job-ready portfolio", "Interview confidence", "Career advancement path"],
      },
    ],
    resources: {
      youtube: [
        "Fireship — Quick tech overviews and modern web dev",
        "Traversy Media — Practical project-based tutorials",
        "The Coding Train — Creative coding and algorithms",
        "Web Dev Simplified — Clear concept explanations",
      ],
      platforms: [
        "freeCodeCamp (free) — Comprehensive web dev curriculum",
        "Frontend Masters (paid) — Expert-led deep dives",
        "Scrimba (freemium) — Interactive coding challenges",
        "Exercism (free) — Language-specific practice",
      ],
      communities: [
        "r/learnprogramming — Supportive beginner community",
        "Dev.to — Developer articles and discussions",
        "Discord: Reactiflux — React-specific help",
        "Hashnode — Technical blogging platform",
      ],
      books: [
        "Eloquent JavaScript by Marijn Haverbeke",
        "You Don't Know JS by Kyle Simpson",
        "The Pragmatic Programmer by Hunt & Thomas",
        "Designing Data-Intensive Applications by Kleppmann",
      ],
    },
    internships: {
      types: [
        "Frontend development internships at startups",
        "Full-stack internships at mid-size companies",
        "Open-source contributor programs (GSoC, MLH)",
        "Freelance projects via Upwork/Toptal",
      ],
      roles: [
        "Junior Frontend Developer",
        "Full-Stack Developer Intern",
        "Software Engineer I",
      ],
      platforms: [
        "LinkedIn Jobs",
        "AngelList / Wellfound",
        "Internshala / Indeed",
        "Company career pages directly",
      ],
      tips: [
        "Build 3-5 polished projects before applying",
        "Contribute to open source for credibility",
        "Tailor your resume for each application",
        "Practice coding interviews on LeetCode/HackerRank",
      ],
    },
    successCriteria: {
      shortTerm: [
        "Complete 3 portfolio projects",
        "Master HTML, CSS, JavaScript basics",
        "Set up GitHub profile with activity",
        "Join 2 developer communities",
      ],
      midTerm: [
        "Build a full-stack application",
        "Contribute to 1 open-source project",
        "Complete 1 freelance or internship project",
        "Solve 50+ coding challenges",
      ],
      longTerm: [
        "Land first developer role or advanced internship",
        "Develop expertise in 1 specialization",
        "Build a professional network of 50+ peers",
        "Mentor at least 1 beginner developer",
      ],
    },
    challenges: [
      "Tutorial hell — watching without building. Force yourself to code daily.",
      "Imposter syndrome — everyone feels it. Focus on progress, not perfection.",
      "Information overload — stick to your roadmap. Don't chase every new framework.",
      "Burnout — sustainable pace beats heroic sprints. Rest is productive.",
      "Rejection in job applications — it's normal. Each 'no' teaches you something.",
    ],
    finalAdvice: `Your combination of ${profile.strengths || "determination"} and interest in ${domain} positions you well for this career path. The most important thing is consistent daily practice — even 30 minutes of focused coding beats 4 hours of unfocused tutorial-watching. Start building today, share your work publicly, and don't wait until you feel "ready" — you'll grow fastest by doing.`,
  };
}
