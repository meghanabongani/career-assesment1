import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserProfile } from "@/types/career";

const STEPS = [
  {
    key: "goal" as const,
    label: "Career Goal",
    question: "What career goal are you aiming for?",
    placeholder: "e.g., Become a full-stack developer, data scientist, UX designer...",
    hint: "Be specific about the role or outcome you're working toward.",
  },
  {
    key: "domain" as const,
    label: "Domain",
    question: "What domain or industry interests you?",
    placeholder: "e.g., Technology, Healthcare, Finance, Creative Arts...",
    hint: "The field where you want to build your career.",
  },
  {
    key: "interests" as const,
    label: "Interests",
    question: "What are your key interests?",
    placeholder: "e.g., Web development, machine learning, mobile apps, game design...",
    hint: "List the topics or areas that genuinely excite you.",
  },
  {
    key: "educationStatus" as const,
    label: "Education",
    question: "What's your current education status?",
    placeholder: "e.g., 2nd year B.Tech in CS, Self-taught, Bootcamp graduate...",
    hint: "Your current academic standing or learning background.",
  },
  {
    key: "skills" as const,
    label: "Skills",
    question: "What skills do you currently have?",
    placeholder: "e.g., Python basics, HTML/CSS, public speaking, project management...",
    hint: "Include both technical and soft skills, even beginner-level ones.",
  },
  {
    key: "strengths" as const,
    label: "Strengths",
    question: "What are your core strengths?",
    placeholder: "e.g., Fast learner, analytical thinking, creativity, persistence...",
    hint: "What comes naturally to you? What do others notice about you?",
  },
  {
    key: "weaknesses" as const,
    label: "Weaknesses",
    question: "What areas need improvement?",
    placeholder: "e.g., Time management, public speaking, advanced math, networking...",
    hint: "Being honest here helps us give better advice. Everyone has gaps.",
  },
  {
    key: "futurePlans" as const,
    label: "Future Plans",
    question: "What are your long-term plans?",
    placeholder: "e.g., Start my own tech company, work at FAANG, become a freelancer...",
    hint: "Where do you see yourself in 3-5 years?",
  },
  {
    key: "learningStyle" as const,
    label: "Learning Style",
    question: "How do you prefer to learn?",
    placeholder: "e.g., Video tutorials, hands-on projects, reading documentation, group study...",
    hint: "Knowing this helps us recommend the right resources.",
  },
  {
    key: "timeCommitment" as const,
    label: "Time",
    question: "How much time can you dedicate weekly?",
    placeholder: "e.g., 10-15 hours/week, full-time, weekends only...",
    hint: "Be realistic — consistency beats intensity.",
  },
];

interface ProfileFormProps {
  onSubmit: (profile: UserProfile) => void;
  onBack: () => void;
}

export default function ProfileForm({ onSubmit, onBack }: ProfileFormProps) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    goal: "",
    domain: "",
    interests: "",
    educationStatus: "",
    skills: "",
    strengths: "",
    weaknesses: "",
    futurePlans: "",
    learningStyle: "",
    timeCommitment: "",
  });

  const current = STEPS[step];
  const value = profile[current.key];
  const isLast = step === STEPS.length - 1;
  const progress = ((step + 1) / STEPS.length) * 100;

  const handleNext = () => {
    if (isLast) {
      onSubmit(profile);
    } else {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    if (step === 0) {
      onBack();
    } else {
      setStep((s) => s - 1);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        {/* Progress bar */}
        <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{current.label}</span>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -30, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-2xl md:text-3xl font-display mb-3">{current.question}</h2>
            <p className="text-muted-foreground mb-8">{current.hint}</p>

            <textarea
              value={value}
              onChange={(e) =>
                setProfile((p) => ({ ...p, [current.key]: e.target.value }))
              }
              placeholder={current.placeholder}
              rows={3}
              className="w-full rounded-xl border border-input bg-card px-4 py-3 text-base placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none transition-shadow duration-200"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && value.trim()) {
                  e.preventDefault();
                  handleNext();
                }
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8">
          <Button variant="ghost" onClick={handlePrev} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? "Home" : "Back"}
          </Button>

          <Button
            variant="hero"
            onClick={handleNext}
            disabled={!value.trim()}
            className="gap-2"
          >
            {isLast ? (
              <>
                Generate My Plan
                <Send className="w-4 h-4" />
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
