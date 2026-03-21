import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onStart: () => void;
}

export default function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-64 h-64 rounded-full surface-cool opacity-60 blur-3xl" />
      <div className="absolute bottom-20 -right-32 w-80 h-80 rounded-full bg-accent/10 opacity-40 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          AI-Powered Career Guidance
        </div>

        <h1 className="text-4xl md:text-6xl font-display leading-[1.1] tracking-tight mb-6">
          Your Personalized Career Roadmap
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
          Answer a few questions about your goals, skills, and interests. 
          Get a tailored career plan with actionable steps.
        </p>

        <Button variant="hero" size="lg" onClick={onStart} className="text-base px-8 py-6 rounded-xl">
          <Compass className="w-5 h-5 mr-2" />
          Start Your Assessment
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative z-10 mt-16 flex items-center gap-8 text-sm text-muted-foreground"
      >
        <span>🎯 Personalized paths</span>
        <span className="w-1 h-1 rounded-full bg-border" />
        <span>📚 Curated resources</span>
        <span className="w-1 h-1 rounded-full bg-border" />
        <span>🛣️ Phase-by-phase roadmap</span>
      </motion.div>
    </section>
  );
}
