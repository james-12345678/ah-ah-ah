import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import TrainingDemo from "@/components/TrainingDemo";
import TrainingProgressReport from "@/components/TrainingProgressReport";
import { useAuth } from "@/contexts/AuthContext";
import {
  GraduationCap,
  Briefcase,
  Building2,
  ArrowRight,
  BookOpen,
  Users,
  Lightbulb,
  X,
  Mail,
  MessageCircle,
  Share2,
} from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const [showProgressReport, setShowProgressReport] = useState(false);
  const [currentPopup, setCurrentPopup] = useState<number | null>(null);
  const [popupSequence, setPopupSequence] = useState(0);
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [expandedBlog, setExpandedBlog] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-logo-teal/8 via-logo-blue/5 to-cyber-blue/6" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border)_1px,transparent_1px)] bg-[size:6rem_4rem] opacity-20" />

        <div className="container relative mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 sm:mb-6">
              Your AI.{" "}
              <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">
                Your Evidence.
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base text-black dark:text-white mb-6 sm:mb-8 leading-relaxed px-4 sm:px-0 animate-pulse">
              Build proof of your skills for school, work, and life.
            </p>

            {user && (
              <div className="mb-8 px-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white px-6 sm:px-8 py-4 text-sm sm:text-base font-bold shadow-2xl transition-all hover:scale-105 w-full sm:w-auto"
                >
                  <Link to="/train-your-twin-app" className="flex items-center justify-center">
                    <span className="hidden xs:inline">Go to your Twin Training dashboard</span>
                    <span className="xs:hidden">Go to Dashboard</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Packages Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center text-foreground mb-2 sm:mb-3">
              Choose Your Package
            </h2>
            <p className="text-center text-xs sm:text-sm text-muted-foreground mb-8 sm:mb-12">
              Start building your AI twin and proof of your skills
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 max-w-6xl mx-auto place-items-center md:place-items-stretch w-full">
              {/* Trainer Package */}
              <Card className="border-2 border-logo-teal/30 hover:border-logo-teal/60 transition-all duration-300 shadow-lg overflow-hidden flex flex-col h-full w-full max-w-sm md:max-w-none md:w-full">
                <CardContent className="p-3 sm:p-4 lg:p-6 flex-1 flex flex-col">
                  <div className="text-center mb-3 sm:mb-4 flex flex-col items-center">
                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground mb-1 sm:mb-2">
                      Trainer Package
                    </h3>
                    <div className="mb-1">
                      <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-logo-teal">KES 1,700</span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-muted-foreground inline-block">One-time payment</span>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6 flex-1 flex flex-col items-center sm:items-start">
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Skill digitisation</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Conversational AI training</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Living CV creation</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Sharable link to Living CV</span>
                    </li>
                  </ul>

                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white font-bold text-[11px] sm:text-xs py-1.5 sm:py-2"
                  >
                    <Link to="/train-your-twin-app/courses" className="flex items-center justify-center gap-1 sm:gap-2">
                      <span className="hidden sm:inline">Sign In</span>
                      <span className="sm:hidden">Start</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Professional Package */}
              <Card className="border-2 border-slate-300 dark:border-slate-700 hover:border-logo-blue/60 transition-all duration-300 shadow-lg overflow-hidden flex flex-col h-full w-full max-w-sm md:max-w-none md:w-full">
                <CardContent className="p-3 sm:p-4 lg:p-6 flex-1 flex flex-col">
                  <div className="text-center mb-3 sm:mb-4 flex flex-col items-center">
                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground mb-1 sm:mb-2">
                      Professional
                    </h3>
                    <span className="inline-block text-[10px] sm:text-xs font-semibold text-logo-blue bg-logo-blue/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                      Monthly subscription
                    </span>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 flex-1 mb-4 sm:mb-6 flex flex-col items-center sm:items-start">
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">ATS-optimized CV</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Skill progress analytics</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">AI-powered interactions</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Real task automation</span>
                    </li>
                  </ul>

                  <Button
                    disabled
                    size="sm"
                    className="w-full bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-not-allowed text-[11px] sm:text-xs font-semibold py-1.5 sm:py-2"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              {/* Corporate Package */}
              <Card className="border-2 border-slate-300 dark:border-slate-700 hover:border-electric-teal/60 transition-all duration-300 shadow-lg overflow-hidden flex flex-col h-full w-full max-w-sm md:max-w-none md:w-full">
                <CardContent className="p-3 sm:p-4 lg:p-6 flex-1 flex flex-col">
                  <div className="text-center mb-3 sm:mb-4 flex flex-col items-center">
                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground mb-1 sm:mb-2">
                      Corporate
                    </h3>
                    <span className="inline-block text-[10px] sm:text-xs font-semibold text-electric-teal bg-electric-teal/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                      Monthly subscription
                    </span>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 flex-1 mb-4 sm:mb-6 flex flex-col items-center sm:items-start">
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Multiple AI twins</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Auto-updating website</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Team version control</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">AI customer support</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Social integration</span>
                    </li>
                    <li className="flex items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left text-[11px] sm:text-xs">
                      <span className="text-electric-teal font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-foreground">Team analytics</span>
                    </li>
                  </ul>

                  <Button
                    disabled
                    size="sm"
                    className="w-full bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-not-allowed text-[11px] sm:text-xs font-semibold py-1.5 sm:py-2"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Twin Growth Flow */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-foreground mb-12 sm:mb-16">
              How It Works
            </h2>

            {/* Triangular layout with circular flow */}
            {/* Unified responsive 4-step process */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Step 1: Create Your Twin */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 relative">
                  <div className="w-full h-full bg-gradient-to-br from-logo-teal to-logo-blue rounded-full flex items-center justify-center shadow-lg">
                    <Users className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-logo-teal text-white text-sm font-bold">
                    1️⃣
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    Create Your Twin
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  An AI that mirrors how you work
                </p>
              </div>

              {/* Step 2: Interact Naturally */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg shadow-lg flex items-center justify-center">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fec8aaf6f713d4001ba68182e7cd7ce77%2Fe4efd42219fb4deabaee31adbd5f6fe2?format=webp&width=800"
                    alt="Interact naturally"
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                  />
                </div>
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-logo-blue text-white text-sm font-bold">
                    2️⃣
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    Interact Naturally
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Ask questions, complete tasks. Every action helps your Twin grow.
                </p>
              </div>

              {/* Step 3: Show Your Evidence */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 relative">
                  <div className="w-full h-full bg-gradient-to-br from-logo-teal to-cyber-blue rounded-lg shadow-lg flex items-center justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2Fec8aaf6f713d4001ba68182e7cd7ce77%2F0b8dcc308c0849bfb5cec098500ba084?format=webp&width=800"
                      alt="Show your evidence"
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-cyber-blue text-white text-sm font-bold">
                    3️⃣
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    Show Your Evidence
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Your Twin documents your work, reasoning, and improvement.
                </p>
              </div>

              {/* Step 4: Auto-generate CVs */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 relative">
                  <div className="w-full h-full bg-gradient-to-br from-logo-teal to-electric-teal rounded-lg shadow-lg flex items-center justify-center">
                    <BookOpen className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-electric-teal text-white text-sm font-bold">
                    4️⃣
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    Auto-generate CVs
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Shareable with lecturers, recruiters, or collaborators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA - Moved after twin growth */}
      <section className="py-8 sm:py-12 bg-background overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-foreground mb-4 sm:mb-6">
              Turn your AI interaction into evidence that proves your skills automatically.
            </h3>

            <div className="flex flex-col items-center gap-4 sm:gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <h3 className="text-sm sm:text-base lg:text-sm font-bold text-foreground text-center">
                  Your twin, your future
                </h3>
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white px-6 sm:px-8 py-3 text-sm sm:text-sm font-bold shadow-2xl transition-colors duration-75 w-full sm:w-auto"
                >
                  <Link
                    to={user ? "/train-your-twin-app/courses" : "/signin"}
                    className="flex items-center justify-center"
                  >
                    {user ? "Go to Courses" : "Sign Up / Sign In"}
                    <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground text-center max-w-md px-4 sm:px-0 mx-auto">
                  Join thousands who've already secured their competitive edge with personalized AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8 sm:mb-12">
              Enrollment Fee
            </h2>

            <Card className="bg-background shadow-lg border-logo-teal/20">
              <CardContent className="p-8 sm:p-12">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">One-time enrollment</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                    KES <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">1,699</span>
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">plus one month free usage</p>
                  <p className="text-sm text-muted-foreground">Start building your AI Twin today</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-8 sm:py-12 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto">
            {/* Video Space */}
            <div className="bg-muted rounded-2xl aspect-video flex items-center justify-center overflow-hidden shadow-lg w-full">
              <video
                src="https://cdn.builder.io/o/assets%2Fe9fa83d816074b2db18f0df1e84c88e8%2Fe0567357e5254b72936acd6d73cd2183?alt=media&token=d3f3f02f-51af-4986-a407-05f2691eb65c&apiKey=e9fa83d816074b2db18f0df1e84c88e8"
                controls
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>


      {/* AI Twin Capabilities Showcase */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-logo-teal/10 via-logo-blue/8 to-cyber-blue/12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 sm:mb-20">
              <div className="inline-block px-6 py-3 bg-gradient-to-r from-electric-teal to-cyber-blue rounded-full border border-white/20 mb-8 shadow-xl">
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  LIVING CV CAPABILITIES
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold mb-8">
                <span className="bg-gradient-to-r from-electric-teal via-neural-blue to-cyber-blue bg-clip-text text-transparent">
                  Learn. Demonstrate. Prove.
                </span>
              </h2>
              <p className="text-sm text-foreground/90 max-w-4xl mx-auto mb-6 leading-relaxed">
                Your AI Living CV captures how you think, work, and improve, turning everyday interactions into credible skill evidence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
              <div className="block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-electric-teal/20 to-electric-teal/40 mb-4 sm:mb-6">
                  <svg className="w-6 w-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  Skill Evidence Capture
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Your work, documented automatically as your Twin records tasks, questions, decisions, and improvements.
                </p>
              </div>

              <div className="block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-neural-blue/20 to-neural-blue/40 mb-4 sm:mb-6">
                  <svg className="w-6 w-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  Reasoning & Reflection
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Show how you think, not just what you produce. Preserve your problem-solving process and feedback received.
                </p>
              </div>

              <div className="block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-ai-accent/20 to-ai-accent/40 mb-4 sm:mb-6">
                  <svg className="w-6 w-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  Multi-Context Skills
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  One Living CV across learning, work, and projects. Your evidence grows wherever you apply yourself.
                </p>
              </div>

              <div className="block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-4 sm:mb-6">
                  <svg className="w-6 w-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  Shareable Proof
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Automatically generate CVs, portfolios, and skill summaries to share with lecturers and recruiters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose Your Twin Path */}
      <section id="products" className="py-12 sm:py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Choose Your Twin Path
            </h2>
            <p className="text-sm text-muted-foreground mb-8 sm:mb-12">
              Select the right AI Twin solution for your journey
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
              <Link
                to="/products/student-twin"
                className="group block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-4 sm:mb-6">
                  <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                  Young Students Twin
                </h3>
                <p className="text-sm text-muted-foreground">
                  For learners of all ages.
                </p>
              </Link>

              <Link
                to="/products/adult-twin"
                className="group block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-blue/40 mb-4 sm:mb-6">
                  <Briefcase className="h-6 w-6 sm:h-8 sm:w-8 text-logo-blue" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                  University Students
                </h3>
                <p className="text-sm text-muted-foreground">
                  Fast-track training for professionals.
                </p>
              </Link>

              <Link
                to="/products/enterprise-twin"
                className="group block p-6 sm:p-8 rounded-2xl bg-background shadow-lg hover:shadow-2xl transition-shadow duration-150 sm:col-span-2 lg:col-span-1"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/40 mb-4 sm:mb-6">
                  <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-cyber-blue" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                  Professional Twin
                </h3>
                <p className="text-sm text-muted-foreground">
                  Scalable AI solutions for teams.
                </p>
              </Link>
            </div>

            <div className="mt-8 sm:mt-12 text-center">
              <p className="text-xs sm:text-sm lg:text-sm text-foreground/80 max-w-2xl mx-auto px-4 sm:px-0 mb-6">
                Ready to Train Your Twin at early age? Start building a personal AI that truly understands you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insights & Updates */}
      <section className="py-12 sm:py-16 lg:py-20 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold mb-4">
              Insights & Updates
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-muted-foreground max-w-3xl mx-auto px-4 sm:px-0">
              Latest thoughts on AI, education, and the future of personalized
              technology.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-4 sm:p-6 text-center sm:text-left">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-4 mx-auto sm:mx-0">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-sm font-bold mb-3">
                  The Future of Personal AI
                </h3>
                <p className="text-muted-foreground text-xs mb-4">
                  Why owning your AI Twin matters more than renting AI tools
                  from big tech companies.
                  {expandedBlog === 'future' && (
                    <span className="block mt-2">
                      Your AI Twin grows with you, learns your unique style, and becomes more valuable over time. Unlike subscription services, you own your data and never lose access to your personalized AI companion.
                    </span>
                  )}
                </p>
                <button
                  onClick={() => setExpandedBlog(expandedBlog === 'future' ? null : 'future')}
                  className="text-logo-teal hover:underline text-xs font-medium w-full sm:w-auto"
                >
                  {expandedBlog === 'future' ? 'Show less ←' : 'Read more →'}
                </button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-4 sm:p-6 text-center sm:text-left">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-blue/40 mb-4 mx-auto sm:mx-0">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-logo-blue" />
                </div>
                <h3 className="text-sm font-bold mb-3">Education Revolution</h3>
                <p className="text-muted-foreground text-xs mb-4">
                  How AI Twins are transforming classrooms and making learning
                  truly personalized.
                  {expandedBlog === 'education' && (
                    <span className="block mt-2">
                      Students show 300% better engagement when learning with AI Twins that adapt to their pace and learning style. Teachers report dramatic improvements in knowledge retention and student confidence.
                    </span>
                  )}
                </p>
                <button
                  onClick={() => setExpandedBlog(expandedBlog === 'education' ? null : 'education')}
                  className="text-logo-blue hover:underline text-xs font-medium w-full sm:w-auto"
                >
                  {expandedBlog === 'education' ? 'Show less ←' : 'Read more →'}
                </button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
              <CardContent className="p-4 sm:p-6 text-center sm:text-left">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/40 mb-4 mx-auto sm:mx-0">
                  <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-cyber-blue" />
                </div>
                <h3 className="text-sm font-bold mb-3">
                  Enterprise Intelligence
                </h3>
                <p className="text-muted-foreground text-xs mb-4">
                  How organizations can embody their vision and culture through
                  AI Twins.
                  {expandedBlog === 'enterprise' && (
                    <span className="block mt-2">
                      Fortune 500 companies achieve 400% productivity gains while maintaining consistent brand voice across all communications. Enterprise AI Twins scale expertise and preserve company culture at any size.
                    </span>
                  )}
                </p>
                <button
                  onClick={() => setExpandedBlog(expandedBlog === 'enterprise' ? null : 'enterprise')}
                  className="text-cyber-blue hover:underline text-xs font-medium w-full sm:w-auto"
                >
                  {expandedBlog === 'enterprise' ? 'Show less ←' : 'Read more →'}
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


      <Footer />

      {/* Device Capabilities Popups */}
      {currentPopup === 1 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-logo-teal/30 animate-in fade-in-0 zoom-in-95 duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-2">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentPopup(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              Email Assistant
            </h3>
            <p className="text-muted-foreground mb-6">
              Your Twin reads, prioritizes, and responds to emails using your
              writing style and communication preferences. It learns from your
              past interactions to maintain your professional tone.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setCurrentPopup(2)}
                className="flex-1 bg-logo-teal hover:bg-logo-teal/90 text-white"
              >
                Next: Messaging
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentPopup(null)}
                className="flex-1"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentPopup === 2 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-logo-blue/30 animate-in fade-in-0 zoom-in-95 duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-blue/40 mb-2">
                <MessageCircle className="w-6 h-6 text-logo-blue" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentPopup(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              Smart Messaging
            </h3>
            <p className="text-muted-foreground mb-6">
              Handle WhatsApp, Telegram, and other messaging platforms with
              intelligent responses that sound like you. Your Twin understands
              context and responds appropriately to different conversation
              types.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setCurrentPopup(3)}
                className="flex-1 bg-logo-blue hover:bg-logo-blue/90 text-white"
              >
                Next: Social Media
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentPopup(1)}
                className="flex-1"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentPopup === 3 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-cyber-blue/30 animate-in fade-in-0 zoom-in-95 duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/40 mb-2">
                <Share2 className="w-6 h-6 text-cyber-blue" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentPopup(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              Social Media Manager
            </h3>
            <p className="text-muted-foreground mb-6">
              Post content, engage with followers, and maintain your social
              media presence across all platforms with your unique voice.
              Available on Mobile, Desktop, Tablet, and Web Browser.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setCurrentPopup(null)}
                className="flex-1 bg-cyber-blue hover:bg-cyber-blue/90 text-white"
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentPopup(2)}
                className="flex-1"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Training Progress Report Dialog */}
      <TrainingProgressReport
        isOpen={showProgressReport}
        onClose={() => setShowProgressReport(false)}
      />
    </div>
  );
};

export default Index;
