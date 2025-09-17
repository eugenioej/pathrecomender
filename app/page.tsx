"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Search, Users, Zap, CheckCircle, Star, MapPin } from "lucide-react";
import Link from "next/link";
import {
  useMotionTemplate,
  useMotionValue,
  motion,
  animate,
} from "framer-motion";

const COLORS_TOP = ["#10B981", "#3B82F6", "#8B5CF6", "#F59E0B"];

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  stepNumber: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <Card className="group relative overflow-hidden border-white/10 bg-background/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-primary/50">
    <CardContent className="p-6">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const StepCard: React.FC<StepCardProps> = ({ icon, title, description, stepNumber }) => (
  <div className="relative">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg mx-auto">
      {stepNumber}
    </div>
    <Card className="group relative overflow-hidden border-white/10 bg-background/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-lg">
      <CardContent className="p-6 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mx-auto">
          {icon}
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  </div>
);

export default function Page() {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [color]);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})`;
  // Styling hooks reserved for future hero CTA decoration
  // const border = useMotionTemplate`1px solid ${color}`;
  // const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  const features = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Smart Path Discovery",
      description: "AI-powered algorithms analyze your goals and preferences to suggest optimal learning and career paths tailored specifically for you."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Expert Community",
      description: "Connect with industry professionals and mentors who provide real-world insights and guidance on your chosen path."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Personalized Roadmaps",
      description: "Get step-by-step roadmaps with milestones, resources, and timelines to keep you on track toward your goals."
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Progress Tracking",
      description: "Monitor your advancement with detailed analytics and celebrate achievements as you progress along your path."
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Skill Assessment",
      description: "Regular evaluations help identify strengths and areas for improvement, ensuring you're always moving forward."
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Opportunity Mapping",
      description: "Discover relevant job opportunities, courses, and networking events aligned with your chosen career path."
    }
  ];

  const steps = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Define Your Goals",
      description: "Tell us about your interests, current skills, and career aspirations. Our AI analyzes this information to understand your unique profile."
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Get Your Path",
      description: "Receive a personalized roadmap with recommended courses, skills to develop, and milestones to achieve your goals."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Start Your Journey",
      description: "Follow your customized path with ongoing support, progress tracking, and adjustments based on your advancement."
    }
  ];
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <motion.section
        style={{
          backgroundImage,
        }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950 px-4 py-24 text-gray-200 z-0"
      >
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-0 flex flex-col">
            <span className="mb-6 inline-block w-fit rounded-full bg-gray-600/50 px-4 py-2 text-sm">
              🚀 AI-Powered Career Guidance
            </span>
            <h1 className="max-w-4xl bg-gradient-to-br from-white to-gray-400 bg-clip-text text-4xl font-bold leading-tight text-transparent sm:text-6xl sm:leading-tight md:text-7xl md:leading-tight">
              Discover Your Perfect Career Path
            </h1>
            <p className="my-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl md:leading-relaxed">
              Get personalized recommendations, expert guidance, and structured roadmaps to achieve your professional goals faster than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/quiz" className="cursor-pointer">
              <Button size="lg" className="group rounded-full bg-white text-neutral-900 hover:bg-white/90 border border-border shadow-sm">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            </div>
          </div>
          <div className="relative z-0 hidden lg:block">
            <div className="relative h-96 w-full rounded-2xl overflow-hidden border border-white/15 shadow-xl">
              <Image src="/hero.jpg" alt="Hikers on a mountain path" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </motion.section>

      <div className="border-t my-10 md:my-14" />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Path Recommend?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform combines AI technology with human expertise to provide you with the most effective career guidance available.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="border-t my-10 md:my-14" />

      {/* How It Works Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started on your career journey in three simple steps. Our streamlined process makes it easy to discover and pursue your ideal path.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <StepCard
                key={index}
                icon={step.icon}
                title={step.title}
                description={step.description}
                stepNumber={index + 1}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/quiz" className="cursor-pointer">
              <Button size="lg" className="group rounded-full">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
