import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Bot, Globe, BarChart2, Shield, User, Users, GraduationCap, Settings, Rocket, ArrowRight } from "lucide-react";

const features = [
  {
    Icon: Bot,
    title: "AI Reading Co-Pilot",
    description:
      "A friendly companion that listens, encourages, and helps sound out tricky words — like having a patient tutor always by their side.",
    variant: "purple" as const,
    iconClass: "text-rocket-purple",
  },
  {
    Icon: Globe,
    title: "Reading Missions",
    description:
      "Short, playful lessons disguised as space missions. Each planet unlocks new reading skills — from letter sounds to full stories.",
    variant: "blue" as const,
    iconClass: "text-rocket-blue",
  },
  {
    Icon: BarChart2,
    title: "Progress You Can See",
    description:
      "Parents and teachers get clear, simple dashboards showing real growth — reading minutes, skills mastered, and what to work on next.",
    variant: "green" as const,
    iconClass: "text-rocket-green",
  },
  {
    Icon: Shield,
    title: "Safe & Ad-Free",
    description:
      "No ads, no external links, no surprises. A calm, protected space where children can learn without distractions.",
    variant: "yellow" as const,
    iconClass: "text-rocket-yellow",
  },
];

const roles = [
  { Icon: User,          label: "Learners",  href: "/learner"  },
  { Icon: Users,         label: "Parents",   href: "/parent"   },
  { Icon: GraduationCap, label: "Teachers",  href: "/teacher"  },
  { Icon: Settings,      label: "Admins",    href: "/admin"    },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rocket-blue/5 via-surface-app to-rocket-purple/5 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <Rocket size={72} className="text-rocket-blue" strokeWidth={1.5} />
          </div>
          <h1 className="font-nunito font-extrabold text-4xl md:text-6xl text-rocket-navy leading-tight mb-4">
            Reading Adventures{" "}
            <span className="text-gradient">Powered by AI</span>
          </h1>
          <p className="text-lg md:text-xl text-rocket-navy/70 max-w-2xl mx-auto mb-8">
            RocketReads makes learning to read feel like a space adventure.
            Short missions, friendly AI support, and real progress — designed
            for young learners aged 4–8.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/learner">
              <Button size="large" variant="primary">
                <span className="flex items-center gap-2">
                  <Rocket size={18} strokeWidth={2} aria-hidden="true" />
                  Try a Mission
                </span>
              </Button>
            </Link>
            <Link href="/parent">
              <Button size="large" variant="secondary">
                I&apos;m a Parent
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-nunito font-extrabold text-2xl md:text-3xl text-center text-rocket-navy mb-12">
            How RocketReads Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} variant={feature.variant} className="flex flex-col gap-3">
                <feature.Icon size={36} strokeWidth={1.6} className={feature.iconClass} aria-hidden="true" />
                <h3 className="font-nunito font-bold text-xl text-rocket-navy">
                  {feature.title}
                </h3>
                <p className="text-rocket-navy/70 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-16 bg-gradient-to-b from-surface-app to-surface-blue/30 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-nunito font-extrabold text-2xl md:text-3xl text-rocket-navy mb-4">
            Built for Everyone in the Learning Journey
          </h2>
          <p className="text-rocket-navy/60 mb-10 max-w-xl mx-auto">
            Whether you&apos;re a learner, parent, teacher, or administrator — RocketReads has a space for you.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {roles.map((role) => (
              <Link key={role.href} href={role.href}>
                <Card className="text-center hover:shadow-md transition-shadow cursor-pointer flex flex-col items-center gap-2 py-5">
                  <role.Icon size={32} strokeWidth={1.6} className="text-rocket-navy/60" aria-hidden="true" />
                  <span className="font-bold text-sm text-rocket-navy">{role.label}</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-nunito font-extrabold text-2xl md:text-3xl text-rocket-navy mb-4">
            Ready to Launch?
          </h2>
          <p className="text-rocket-navy/60 mb-8">
            Every child deserves a reading adventure. Start exploring RocketReads today.
          </p>
          <Link href="/learner">
            <Button size="large" variant="success">
              <span className="flex items-center gap-2">
                Start Reading
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </span>
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
