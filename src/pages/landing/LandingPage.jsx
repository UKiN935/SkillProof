import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Button } from '../../components/common/Button';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Badge, StatusBadge } from '../../components/common/Badge';
import {
  Shield,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Terminal,
  Award,
  Layers,
  Search,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu,
  Lock,
  Compass,
  FileCheck2,
  Users
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function LandingPage() {
  const { switchRole } = useAuthDemo();
  const navigate = useNavigate();
  const [activeRoleTab, setActiveRoleTab] = useState('candidate');

  const handleEnterWorkspace = (role, path) => {
    switchRole(role);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden border-b border-[#252C39]">
        {/* Subtle background glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-[#6487FF]/10 via-[#A78BFA]/10 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171C26] border border-[#252C39] text-xs font-mono text-[#6487FF] mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#6487FF] animate-pulse" />
            EVIDENCE-BASED SKILL ASSESSMENT
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F3F5F9] max-w-4xl mx-auto leading-[1.1]">
            Skills are claimed. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6487FF] via-[#7998FF] to-[#A78BFA]">
              Proof is demonstrated.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-lg text-[#A3ADBD] max-w-2xl mx-auto leading-relaxed">
            Turn projects, technical understanding, and structured evaluations into a clearer picture of what candidates can actually demonstrate.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              variant="primary"
              onClick={() => handleEnterWorkspace('Candidate', '/candidate/projects/new')}
              iconRight={ArrowRight}
            >
              Build Your Portfolio
            </Button>
            <Link to="/candidates">
              <Button size="lg" variant="secondary" icon={Search}>
                Explore Candidates
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#778397] font-medium">
            Built around projects, evidence, and meaningful peer feedback.
          </p>

          {/* Sophisticated Mock Dashboard Composition */}
          <div className="mt-14 max-w-5xl mx-auto rounded-2xl border border-[#343D4D] bg-[#0D1017] p-2 sm:p-4 shadow-2xl relative text-left">
            {/* Window Top Controls */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252C39] px-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#F07883]/60" />
                <div className="w-3 h-3 rounded-full bg-[#E7B96A]/60" />
                <div className="w-3 h-3 rounded-full bg-[#55C99A]/60" />
                <span className="ml-2 font-mono text-[11px] text-[#778397]">
                  skillproof://evaluations/rep-1 — VortexKV Verification
                </span>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status="Reviewed" />
                <span className="hidden sm:inline font-mono text-xs text-[#55C99A] font-bold">
                  28/30 (93%)
                </span>
              </div>
            </div>

            {/* Mock Dashboard Body */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-2">
              {/* Candidate & Project Meta */}
              <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
                      alt="Alex Morgan"
                      className="w-10 h-10 rounded-lg object-cover border border-[#252C39]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#F3F5F9]">Alex Morgan</div>
                      <div className="text-[11px] text-[#A3ADBD]">Systems & Full-Stack</div>
                    </div>
                  </div>
                  <h4 className="font-semibold text-xs text-[#F3F5F9] mb-1">
                    VortexKV: Distributed Raft Key-Value Engine
                  </h4>
                  <p className="text-[11px] text-[#778397] leading-relaxed">
                    Production-grade Go key-value store with raft consensus, log compaction, and Jepsen-verified linearizability.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#252C39]">
                  <div className="flex flex-wrap gap-1">
                    {["Go", "Raft", "gRPC", "Docker", "Prometheus"].map(t => (
                      <span key={t} className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[#6487FF]">
                    <span className="flex items-center gap-1 hover:underline cursor-pointer">
                      <Github className="w-3 h-3" /> alexmorgan/vortex-kv
                    </span>
                    <span className="flex items-center gap-1 hover:underline cursor-pointer">
                      <ExternalLink className="w-3 h-3" /> Live Demo
                    </span>
                  </div>
                </div>
              </div>

              {/* Rubric Breakdown Scorecard */}
              <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F3F5F9]">Structured Evaluation Rubric</span>
                  <span className="text-[11px] font-mono text-[#55C99A]">6/6 Criteria</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "Code Quality & Modularity", score: 5 },
                    { label: "Technical Understanding", score: 5 },
                    { label: "Problem-Solving & Resiliency", score: 5 },
                    { label: "Project Functionality", score: 5 },
                    { label: "Evidence Quality & Jepsen Logs", score: 4 },
                    { label: "Communication & Answers", score: 4 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-[11px]">
                      <span className="text-[#A3ADBD]">{item.label}</span>
                      <div className="flex items-center gap-1 font-mono">
                        <div className="w-16 h-1.5 bg-[#171C26] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#6487FF] rounded-full"
                            style={{ width: `${(item.score / 5) * 100}%` }}
                          />
                        </div>
                        <span className="text-[#F3F5F9] font-bold w-4 text-right">{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviewer Feedback & Publication */}
              <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#F3F5F9]">Reviewer Assessment</span>
                    <span className="text-[10px] text-[#778397]">Jordan Lee (Staff Lead)</span>
                  </div>
                  <blockquote className="text-[11px] text-[#A3ADBD] italic bg-[#0D1017] p-2.5 rounded-lg border border-[#252C39] leading-relaxed">
                    "Alex exhibits exceptional mastery over distributed consensus. Rather than simply claiming skills, the project provides verifiable proof via deterministic chaos test runs."
                  </blockquote>
                </div>

                <div className="pt-2 border-t border-[#252C39] flex items-center justify-between">
                  <div className="text-[11px] text-[#55C99A] flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Published Report
                  </div>
                  <Link to="/reports/rep-1">
                    <Button size="xs" variant="primary" iconRight={ChevronRight}>
                      Inspect Report
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Value Strip */}
      <section className="py-8 bg-[#0D1017] border-b border-[#252C39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-3">
              <div className="text-xs font-mono font-bold text-[#6487FF] uppercase tracking-wider mb-1">
                Evidence-First
              </div>
              <div className="text-xs text-[#A3ADBD]">Projects with git repos & live benchmarks</div>
            </div>
            <div className="p-3">
              <div className="text-xs font-mono font-bold text-[#A78BFA] uppercase tracking-wider mb-1">
                Standardized Rubric
              </div>
              <div className="text-xs text-[#A3ADBD]">6 core criteria evaluated on 0–5 scale</div>
            </div>
            <div className="p-3">
              <div className="text-xs font-mono font-bold text-[#64D8E8] uppercase tracking-wider mb-1">
                Technical Challenges
              </div>
              <div className="text-xs text-[#A3ADBD]">Deep problem-solving questions & answers</div>
            </div>
            <div className="p-3">
              <div className="text-xs font-mono font-bold text-[#55C99A] uppercase tracking-wider mb-1">
                Verifiable Reports
              </div>
              <div className="text-xs text-[#A3ADBD]">Auditable reports for engineering recruiters</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-[#090B10] border-b border-[#252C39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="blue" size="sm">WORKFLOW</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3F5F9] mt-3">
            How SkillProof Works
          </h2>
          <p className="text-sm text-[#A3ADBD] max-w-xl mx-auto mt-3">
            A three-step verification process moving from candidate project evidence to peer reviewer evaluation and published reports.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all relative">
              <div className="w-10 h-10 rounded-xl bg-[#6487FF]/10 text-[#6487FF] border border-[#6487FF]/20 flex items-center justify-center font-mono font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-[#F3F5F9]">Build Your Evidence</h3>
              <p className="mt-2 text-xs text-[#A3ADBD] leading-relaxed">
                Connect your GitHub repositories, live demo URLs, architecture diagrams, and benchmark test suites. Document your individual contributions and technical hurdles.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all relative">
              <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/10 text-[#A78BFA] border border-[#A78BFA]/20 flex items-center justify-center font-mono font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-[#F3F5F9]">Get Evaluated</h3>
              <p className="mt-2 text-xs text-[#A3ADBD] leading-relaxed">
                Senior engineering reviewers inspect your codebase, score your implementation against a 6-factor rubric, and post probing technical questions to test runtime depth.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all relative">
              <div className="w-10 h-10 rounded-xl bg-[#55C99A]/10 text-[#55C99A] border border-[#55C99A]/20 flex items-center justify-center font-mono font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-[#F3F5F9]">Share Your Proof</h3>
              <p className="mt-2 text-xs text-[#A3ADBD] leading-relaxed">
                Publish comprehensive evaluation reports. Recruiters and engineering leads inspect tangible scores, rubric breakdowns, and candid strengths without speculative claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Benefits Interactive Section */}
      <section className="py-20 bg-[#0D1017] border-b border-[#252C39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge variant="violet" size="sm">PERSONAS</Badge>
            <h2 className="text-3xl font-extrabold text-[#F3F5F9] mt-3">
              One Unified Workspace. Three Distinct Roles.
            </h2>
            <div className="mt-6 flex justify-center gap-2">
              {[
                { id: 'candidate', label: 'Candidates', role: 'Candidate' },
                { id: 'reviewer', label: 'Reviewers', role: 'Reviewer' },
                { id: 'recruiter', label: 'Recruiters', role: 'Recruiter' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveRoleTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeRoleTab === tab.id
                      ? 'bg-[#6487FF] text-white shadow-sm'
                      : 'bg-[#11151D] text-[#A3ADBD] hover:text-[#F3F5F9] border border-[#252C39]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Role Tab Panels */}
          {activeRoleTab === 'candidate' && (
            <div className="bg-[#11151D] border border-[#252C39] rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
              <div>
                <Badge variant="blue">CANDIDATE EXPERIENCE</Badge>
                <h3 className="text-2xl font-bold text-[#F3F5F9] mt-3">
                  Turn your work into a structured, verifiable portfolio.
                </h3>
                <p className="text-xs text-[#A3ADBD] mt-3 leading-relaxed">
                  Stop relying on bullet points that anyone can paste on a resume. Present actual GitHub repositories, benchmark test outputs, architectural decisions, and answer reviewer technical questions.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#F3F5F9]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Attach live demos and reproducible test evidence</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Answer technical defense questions directly in the platform</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Receive detailed, actionable scorecards and feedback</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    onClick={() => handleEnterWorkspace('Candidate', '/candidate')}
                    iconRight={ArrowRight}
                  >
                    Enter Candidate Workspace
                  </Button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#090B10] border border-[#252C39] space-y-3 font-mono text-xs">
                <div className="text-[11px] text-[#778397] uppercase">Candidate Portfolio Snapshot</div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#11151D] border border-[#252C39]">
                  <span className="text-[#F3F5F9]">VortexKV Engine</span>
                  <StatusBadge status="Reviewed" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#11151D] border border-[#252C39]">
                  <span className="text-[#F3F5F9]">HyperFlow Telemetry</span>
                  <StatusBadge status="Reviewed" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#11151D] border border-[#252C39]">
                  <span className="text-[#F3F5F9]">AuraDB Time Series</span>
                  <StatusBadge status="Draft" />
                </div>
              </div>
            </div>
          )}

          {activeRoleTab === 'reviewer' && (
            <div className="bg-[#11151D] border border-[#252C39] rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
              <div>
                <Badge variant="violet">REVIEWER EXPERIENCE</Badge>
                <h3 className="text-2xl font-bold text-[#F3F5F9] mt-3">
                  Evaluate projects with consistent rubrics and constructive feedback.
                </h3>
                <p className="text-xs text-[#A3ADBD] mt-3 leading-relaxed">
                  Evaluate candidates against six standardized dimensions. Pose probing questions, test claims, save drafts, and publish transparent demonstration reports.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#F3F5F9]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>6 standardized criteria scored 0 to 5</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Save in-progress drafts and request candidate revisions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Publish signed verification reports</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    onClick={() => handleEnterWorkspace('Reviewer', '/reviewer')}
                    iconRight={ArrowRight}
                  >
                    Enter Reviewer Workspace
                  </Button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#090B10] border border-[#252C39] space-y-3 font-mono text-xs">
                <div className="text-[11px] text-[#778397] uppercase">Review Queue Assignments</div>
                <div className="p-3 rounded-lg bg-[#11151D] border border-[#252C39] space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[#F3F5F9]">GateGuardian Proxy</span>
                    <StatusBadge status="Pending" />
                  </div>
                  <div className="text-[10px] text-[#778397]">Candidate: Priya Nair</div>
                </div>
                <div className="p-3 rounded-lg bg-[#11151D] border border-[#252C39] space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[#F3F5F9]">InfraPulse Agent</span>
                    <StatusBadge status="Under Review" />
                  </div>
                  <div className="text-[10px] text-[#778397]">Candidate: Marcus Chen</div>
                </div>
              </div>
            </div>
          )}

          {activeRoleTab === 'recruiter' && (
            <div className="bg-[#11151D] border border-[#252C39] rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
              <div>
                <Badge variant="cyan">RECRUITER EXPERIENCE</Badge>
                <h3 className="text-2xl font-bold text-[#F3F5F9] mt-3">
                  Evidence-driven candidate discovery and comparison.
                </h3>
                <p className="text-xs text-[#A3ADBD] mt-3 leading-relaxed">
                  Filter by validated technical skills, inspect published assessment reports, compare candidates side-by-side, and save top talent to your shortlist.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#F3F5F9]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Filter by verified scores, frameworks, and project types</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Side-by-side comparison of up to 3 candidates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
                    <span>Inspect candid strengths and areas for improvement</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    onClick={() => handleEnterWorkspace('Recruiter', '/recruiter')}
                    iconRight={ArrowRight}
                  >
                    Enter Recruiter Workspace
                  </Button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#090B10] border border-[#252C39] space-y-3 font-mono text-xs">
                <div className="text-[11px] text-[#778397] uppercase">Top Talent Directory Snapshot</div>
                <div className="p-3 rounded-lg bg-[#11151D] border border-[#252C39] flex items-center justify-between">
                  <span className="text-[#F3F5F9]">Elena Rostova (Frontend)</span>
                  <span className="text-[#55C99A] font-bold">29/30 (97%)</span>
                </div>
                <div className="p-3 rounded-lg bg-[#11151D] border border-[#252C39] flex items-center justify-between">
                  <span className="text-[#F3F5F9]">Alex Morgan (Systems)</span>
                  <span className="text-[#55C99A] font-bold">28/30 (93%)</span>
                </div>
                <div className="p-3 rounded-lg bg-[#11151D] border border-[#252C39] flex items-center justify-between">
                  <span className="text-[#F3F5F9]">Amina Al-Mansoor (ML)</span>
                  <span className="text-[#55C99A] font-bold">28/30 (93%)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-20 bg-[#090B10] border-b border-[#252C39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="blue" size="sm">CORE CAPABILITIES</Badge>
          <h2 className="text-3xl font-extrabold text-[#F3F5F9] mt-3">
            Designed for Technical Rigor
          </h2>
          <p className="text-xs text-[#A3ADBD] max-w-xl mx-auto mt-2">
            Every feature is engineered to replace subjective self-assessments with demonstrable engineering evidence.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: GitBranch,
                title: "Evidence-Backed Submissions",
                desc: "Link GitHub repositories, commit logs, PR diffs, and live deployed applications to substantiate claims."
              },
              {
                icon: Award,
                title: "Standardized 0-5 Rubrics",
                desc: "Six consistent criteria covering code quality, architecture, edge-case resilience, and documentation."
              },
              {
                icon: Terminal,
                title: "Technical Questioning",
                desc: "Reviewers challenge candidates with questions to probe runtime depth, memory models, and trade-offs."
              },
              {
                icon: FileCheck2,
                title: "Printable Reports",
                desc: "High-density evaluation reports summarizing strengths, areas for improvement, and reviewer signatures."
              },
              {
                icon: Users,
                title: "Talent Directory & Search",
                desc: "Instant search and multifaceted filters across 12+ real-world tech stacks and verified score thresholds."
              },
              {
                icon: Layers,
                title: "Candidate Comparison",
                desc: "Compare candidates side-by-side across scores, categories, and published reports."
              }
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all">
                  <div className="w-9 h-9 rounded-lg bg-[#171C26] border border-[#252C39] flex items-center justify-center text-[#6487FF] mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-[#F3F5F9]">{f.title}</h4>
                  <p className="text-xs text-[#A3ADBD] mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 bg-gradient-to-b from-[#090B10] to-[#0D1017] border-b border-[#252C39] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F5F9] tracking-tight">
            Make your work speak for itself.
          </h2>
          <p className="mt-3 text-sm text-[#A3ADBD] max-w-xl mx-auto">
            Experience the complete frontend prototype of SkillProof with simulated candidate, reviewer, recruiter, and administrator roles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register">
              <Button size="lg" variant="primary" iconRight={ArrowRight}>
                Get Started
              </Button>
            </Link>
            <Link to="/candidates">
              <Button size="lg" variant="secondary" icon={Search}>
                Explore Candidates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
