export interface UserProfile {
  goal: string;
  domain: string;
  interests: string;
  educationStatus: string;
  skills: string;
  strengths: string;
  weaknesses: string;
  futurePlans: string;
  learningStyle: string;
  timeCommitment: string;
}

export interface CareerResult {
  careerRecommendation: string;
  justification: string;
  profileSummary: string;
  strengths: string[];
  skillGaps: string[];
  roadmap: {
    phase: string;
    title: string;
    skills: string[];
    tools: string[];
    projects: string[];
    outcomes: string[];
  }[];
  resources: {
    youtube: string[];
    platforms: string[];
    communities: string[];
    books: string[];
  };
  internships: {
    types: string[];
    roles: string[];
    platforms: string[];
    tips: string[];
  };
  successCriteria: {
    shortTerm: string[];
    midTerm: string[];
    longTerm: string[];
  };
  challenges: string[];
  finalAdvice: string;
}
