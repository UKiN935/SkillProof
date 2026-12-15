import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Button } from '../../components/common/Button';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Badge } from '../../components/common/Badge';
import { RUBRIC_CRITERIA_INFO } from '../../components/common/RubricRow';
import { Shield, CheckCircle2, ArrowRight, GitBranch, Terminal, FileText, Award, HelpCircle } from 'lucide-react';

export function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />
      <Navbar />

      <main className="flex-1 py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="blue">METHODOLOGY & ARCHITECTURE</Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F3F5F9]">
            Evidence Over Claims.
          </h1>
          <p className="text-sm sm:text-base text-[#A3ADBD] leading-relaxed">
            SkillProof operates on a simple premise: a software engineer's competence is best demonstrated through reproducible projects, architectural explanations, and structured peer evaluations.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#6487FF]/10 text-[#6487FF] flex items-center justify-center font-bold">
              1
            </div>
            <h3 className="text-base font-bold text-[#F3F5F9]">Primary Source Evidence</h3>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              Every skill tag must be backed by a concrete project submission. We prioritize actual git commit histories, deployment endpoints, benchmark flamegraphs, and integration test runs.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/10 text-[#A78BFA] flex items-center justify-center font-bold">
              2
            </div>
            <h3 className="text-base font-bold text-[#F3F5F9]">Standardized Rubrics</h3>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              Evaluations follow six explicit dimensions scored on a 0 to 5 scale (maximum 30 points). This eliminates arbitrary letter grades and creates a consistent benchmark across diverse candidates.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#55C99A]/10 text-[#55C99A] flex items-center justify-center font-bold">
              3
            </div>
            <h3 className="text-base font-bold text-[#F3F5F9]">Auditable Reports</h3>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              Evaluation reports are public, printable, and transparent. Recruiters can inspect reviewer identities, individual criterion scores, candidate answers to technical challenges, and highlighted weaknesses.
            </p>
          </div>
        </div>

        {/* The 6 Rubric Criteria Deep Dive */}
        <div className="p-8 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#F3F5F9]">The Six Evaluation Dimensions</h2>
            <p className="text-xs text-[#A3ADBD] mt-1">
              Every reviewer evaluates candidate projects using this standardized matrix.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(RUBRIC_CRITERIA_INFO).map(([key, info]) => (
              <div key={key} className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-1">
                <div className="text-xs font-semibold text-[#6487FF] font-mono">{info.title}</div>
                <p className="text-xs text-[#A3ADBD] leading-relaxed">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer / Ethics Statement */}
        <div className="p-6 rounded-2xl bg-[#171C26]/40 border border-[#252C39] text-xs text-[#A3ADBD] space-y-2">
          <div className="font-semibold text-sm text-[#F3F5F9] flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#6487FF]" />
            Integrity & Context Disclaimer
          </div>
          <p className="leading-relaxed">
            SkillProof does not claim that a high evaluation score guarantees real-world performance in every organizational context. Engineering ability is multidimensional. SkillProof aims to provide clearer, verifiable signal to replace uncorroborated resume claims with actionable evidence and technical dialogue.
          </p>
        </div>

        {/* Action Button */}
        <div className="text-center pt-4">
          <Link to="/register">
            <Button size="lg" variant="primary" iconRight={ArrowRight}>
              Try the Demonstration Now
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
