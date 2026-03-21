import { motion } from "framer-motion";
import {
  Target,
  User,
  Brain,
  Map,
  BookOpen,
  Briefcase,
  BarChart3,
  AlertTriangle,
  Rocket,
  ArrowLeft,
  Wrench,
  FolderOpen,
  CheckCircle2,
} from "lucide-react";
import { CareerResult } from "@/types/career";
import { Button } from "@/components/ui/button";

interface ResultsViewProps {
  result: CareerResult;
  onReset: () => void;
}

const sectionAnim = (i: number) => ({
  initial: { opacity: 0, y: 16, filter: "blur(4px)" } as const,
  animate: { opacity: 1, y: 0, filter: "blur(0px)" } as const,
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

function SectionCard({
  icon: Icon,
  title,
  children,
  index,
  accent = false,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  index: number;
  accent?: boolean;
}) {
  return (
    <motion.div {...sectionAnim(index)} className={`rounded-2xl border p-6 md:p-8 ${accent ? "surface-cool border-primary/20" : "bg-card"}`}>
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-display">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResultsView({ result, onReset }: ResultsViewProps) {
  let idx = 0;

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <motion.div {...sectionAnim(idx++)} className="mb-12">
        <Button variant="ghost" onClick={onReset} className="gap-2 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Start Over
        </Button>
        <h1 className="text-3xl md:text-4xl font-display mb-2">Your Career Blueprint</h1>
        <p className="text-muted-foreground">A personalized plan based on your unique profile.</p>
      </motion.div>

      <div className="space-y-6">
        {/* Career Recommendation */}
        <SectionCard icon={Target} title="Career Recommendation" index={idx++} accent>
          <p className="text-lg font-semibold text-primary mb-2">{result.careerRecommendation}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{result.justification}</p>
        </SectionCard>

        {/* Profile Summary */}
        <SectionCard icon={User} title="Profile Summary" index={idx++}>
          <p className="text-sm leading-relaxed">{result.profileSummary}</p>
        </SectionCard>

        {/* Strengths & Gaps */}
        <SectionCard icon={Brain} title="Strengths & Skill Gaps" index={idx++}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3 text-success">Strengths</h4>
              <BulletList items={result.strengths} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3 text-accent">Skill Gaps</h4>
              <BulletList items={result.skillGaps} />
            </div>
          </div>
        </SectionCard>

        {/* Roadmap */}
        <SectionCard icon={Map} title="Personalized Roadmap" index={idx++}>
          <div className="space-y-8">
            {result.roadmap.map((phase, pi) => (
              <div key={pi} className="relative pl-6 border-l-2 border-primary/20">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                <h4 className="font-semibold mb-1">{phase.phase}: {phase.title}</h4>
                <div className="grid sm:grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Brain className="w-3 h-3" /> Skills
                    </p>
                    <BulletList items={phase.skills} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Wrench className="w-3 h-3" /> Tools
                    </p>
                    <BulletList items={phase.tools} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                      <FolderOpen className="w-3 h-3" /> Projects
                    </p>
                    <BulletList items={phase.projects} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Outcomes
                    </p>
                    <BulletList items={phase.outcomes} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Learning Resources */}
        <SectionCard icon={BookOpen} title="Learning Resources" index={idx++}>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">🎥 YouTube Channels</h4>
              <BulletList items={result.resources.youtube} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">💻 Platforms</h4>
              <BulletList items={result.resources.platforms} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">👥 Communities</h4>
              <BulletList items={result.resources.communities} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">📖 Books</h4>
              <BulletList items={result.resources.books} />
            </div>
          </div>
        </SectionCard>

        {/* Internships & Jobs */}
        <SectionCard icon={Briefcase} title="Internships & Job Path" index={idx++}>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">Internship Types</h4>
              <BulletList items={result.internships.types} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Target Roles</h4>
              <BulletList items={result.internships.roles} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Where to Apply</h4>
              <BulletList items={result.internships.platforms} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Pro Tips</h4>
              <BulletList items={result.internships.tips} />
            </div>
          </div>
        </SectionCard>

        {/* Success Criteria */}
        <SectionCard icon={BarChart3} title="Success Criteria" index={idx++}>
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">Short-term (1–3 mo)</h4>
              <BulletList items={result.successCriteria.shortTerm} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Mid-term (3–6 mo)</h4>
              <BulletList items={result.successCriteria.midTerm} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Long-term (6–12 mo)</h4>
              <BulletList items={result.successCriteria.longTerm} />
            </div>
          </div>
        </SectionCard>

        {/* Challenges */}
        <SectionCard icon={AlertTriangle} title="Challenges to Expect" index={idx++}>
          <BulletList items={result.challenges} />
        </SectionCard>

        {/* Final Advice */}
        <SectionCard icon={Rocket} title="Final Advice" index={idx++} accent>
          <p className="text-sm leading-relaxed">{result.finalAdvice}</p>
        </SectionCard>
      </div>

      <motion.div {...sectionAnim(idx)} className="mt-12 text-center">
        <Button variant="hero" size="lg" onClick={onReset} className="px-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Start a New Assessment
        </Button>
      </motion.div>
    </section>
  );
}
