import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ProfileForm from "@/components/ProfileForm";
import ResultsView from "@/components/ResultsView";
import { UserProfile, CareerResult } from "@/types/career";
import { generateMockResult } from "@/lib/mockCareerData";

type View = "hero" | "form" | "results";

export default function Index() {
  const [view, setView] = useState<View>("hero");
  const [result, setResult] = useState<CareerResult | null>(null);

  const handleSubmit = (profile: UserProfile) => {
    const data = generateMockResult(profile);
    setResult(data);
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setResult(null);
    setView("hero");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (view === "results" && result) {
    return <ResultsView result={result} onReset={handleReset} />;
  }

  if (view === "form") {
    return <ProfileForm onSubmit={handleSubmit} onBack={() => setView("hero")} />;
  }

  return <HeroSection onStart={() => setView("form")} />;
}
