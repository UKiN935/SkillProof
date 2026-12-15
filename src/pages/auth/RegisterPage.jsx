import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useToast } from '../../components/common/Toast';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Badge } from '../../components/common/Badge';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Shield, CheckCircle2, ArrowRight } from 'lucide-react';

export function RegisterPage() {
  const { registerUser } = useAuthDemo();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Candidate');
  const [termsAgreed, setTermsAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!termsAgreed) {
      setError("Please accept the demonstration terms.");
      return;
    }

    registerUser(name, email, role);
    addToast({
      title: "Demonstration Account Created",
      message: `Welcome, ${name}! Logged in as ${role}.`,
      type: "success"
    });

    if (role === 'Candidate') navigate('/candidate');
    else if (role === 'Reviewer') navigate('/reviewer');
    else navigate('/recruiter');
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Info Panel */}
        <div className="hidden lg:flex lg:w-1/2 bg-[#0D1017] border-r border-[#252C39] p-12 flex-col justify-between relative overflow-hidden text-left">
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6487FF] to-[#A78BFA] flex items-center justify-center text-white">
                <Shield className="w-4 h-4 fill-white/20" />
              </div>
              <span className="font-bold text-base tracking-tight text-[#F3F5F9] font-mono">
                SkillProof<span className="text-[#6487FF]">.</span>
              </span>
            </Link>

            <div className="mt-16 max-w-md">
              <Badge variant="violet" size="sm">JOIN SKILLPROOF</Badge>
              <h2 className="text-3xl font-extrabold text-[#F3F5F9] mt-3 leading-snug">
                Join an evidence-driven developer platform.
              </h2>
              <p className="mt-3 text-sm text-[#A3ADBD] leading-relaxed">
                Whether demonstrating your own skills, evaluating peer submissions against standardized rubrics, or hiring verified engineering talent.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-3 text-xs text-[#A3ADBD] max-w-md">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
              <span>Full access to candidate, reviewer, and recruiter workflows</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
              <span>Simulated client-side storage without backend setup</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#55C99A]" />
              <span>Tested on real-world engineering project schemas</span>
            </div>
          </div>

          <div className="relative z-10 text-xs text-[#778397]">
            © 2026 SkillProof Prototype. No real servers or credentials are stored.
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12 text-left">
          <div className="w-full max-w-md space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#F3F5F9]">Create Demonstration Account</h1>
              <p className="text-xs text-[#A3ADBD] mt-1">
                Select your intended demonstration persona below.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-[#F07883]/10 border border-[#F07883]/30 text-xs text-[#F07883]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maya Patel"
              />

              <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="maya.patel@example.com"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
                <Input
                  label="Confirm Password"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A3ADBD] mb-1.5">
                  Select Your Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'Candidate', title: 'Candidate', desc: 'Build Portfolio' },
                    { id: 'Reviewer', title: 'Reviewer', desc: 'Score Rubrics' },
                    { id: 'Recruiter', title: 'Recruiter', desc: 'Find Talent' },
                  ].map(r => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        role === r.id
                          ? 'bg-[#171C26] border-[#6487FF] text-[#F3F5F9] shadow-xs'
                          : 'bg-[#11151D] border-[#252C39] text-[#A3ADBD] hover:border-[#343D4D]'
                      }`}
                    >
                      <div className="text-xs font-bold">{r.title}</div>
                      <div className="text-[10px] text-[#778397] mt-0.5">{r.desc}</div>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-[#778397] mt-1.5">
                  Note: Administrator roles are managed internally and cannot be self-registered.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="rounded bg-[#11151D] border-[#252C39] text-[#6487FF] focus:ring-0 cursor-pointer"
                />
                <label htmlFor="terms" className="text-xs text-[#A3ADBD] cursor-pointer">
                  I understand this is a local client-side prototype.
                </label>
              </div>

              <Button type="submit" variant="primary" className="w-full" size="md" iconRight={ArrowRight}>
                Create Demonstration Profile
              </Button>
            </form>

            <div className="text-center text-xs text-[#A3ADBD] pt-2">
              Already have an account?{' '}
              <Link to="/login" className="text-[#6487FF] hover:underline font-medium">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
