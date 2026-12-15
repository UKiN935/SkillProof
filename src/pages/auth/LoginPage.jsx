import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useToast } from '../../components/common/Toast';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Badge } from '../../components/common/Badge';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Shield, Eye, EyeOff, Sparkles, ArrowRight, UserCheck } from 'lucide-react';

export function LoginPage() {
  const { switchRole, customLogin } = useAuthDemo();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('alex.morgan@demo.skillproof.dev');
  const [password, setPassword] = useState('demo-password-123');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('Candidate');

  const handleStandardSubmit = (e) => {
    e.preventDefault();
    customLogin(email, role);
    addToast({
      title: "Simulated Login Successful",
      message: `Signed in as ${email} (${role}).`,
      type: "success"
    });
    if (role === 'Candidate') navigate('/candidate');
    else if (role === 'Reviewer') navigate('/reviewer');
    else if (role === 'Recruiter') navigate('/recruiter');
    else navigate('/admin');
  };

  const handleQuickDemoLogin = (roleName, path) => {
    switchRole(roleName);
    addToast({
      title: `Logged in as ${roleName}`,
      message: `Switched demonstration persona to ${roleName}.`,
      type: "info"
    });
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Side: Brand & Visual Preview */}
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
              <Badge variant="blue" size="sm">EVIDENCE OS</Badge>
              <h2 className="text-3xl font-extrabold text-[#F3F5F9] mt-3 leading-snug">
                Prove Your Skills. Back Them With Evidence.
              </h2>
              <p className="mt-3 text-sm text-[#A3ADBD] leading-relaxed">
                Connect your engineering portfolio, undergo structured evaluations with senior peers, and share verified technical reports with recruiters.
              </p>
            </div>
          </div>

          {/* Assessment preview card */}
          <div className="relative z-10 p-5 rounded-2xl bg-[#11151D] border border-[#252C39] max-w-md space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#6487FF] font-bold">VORTEX-KV // ASSESSMENT</span>
              <span className="text-[#55C99A]">28 / 30 (93%)</span>
            </div>
            <div className="text-[11px] text-[#A3ADBD]">
              Raft Consensus Algorithm & Jepsen Partition Chaos
            </div>
            <div className="w-full bg-[#171C26] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#6487FF] h-full rounded-full" style={{ width: '93%' }} />
            </div>
          </div>

          <div className="relative z-10 text-xs text-[#778397]">
            © 2026 SkillProof Prototype. All demonstration profiles are simulated locally.
          </div>
        </div>

        {/* Right Side: Login Form & Quick Demo Logins */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12 text-left">
          <div className="w-full max-w-md space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#F3F5F9]">Sign in to SkillProof</h1>
              <p className="text-xs text-[#A3ADBD] mt-1">
                Prototype mode — accounts and sessions are simulated locally.
              </p>
            </div>

            {/* Quick Demo Login Grid */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <div className="text-[11px] uppercase font-bold text-[#778397] tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#6487FF]" />
                One-Click Quick Login
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('Candidate', '/candidate')}
                  className="p-2.5 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] text-left transition-all"
                >
                  <div className="text-xs font-semibold text-[#F3F5F9]">Candidate</div>
                  <div className="text-[10px] text-[#778397]">Alex Morgan</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('Reviewer', '/reviewer')}
                  className="p-2.5 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] text-left transition-all"
                >
                  <div className="text-xs font-semibold text-[#F3F5F9]">Reviewer</div>
                  <div className="text-[10px] text-[#778397]">Jordan Lee</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('Recruiter', '/recruiter')}
                  className="p-2.5 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] text-left transition-all"
                >
                  <div className="text-xs font-semibold text-[#F3F5F9]">Recruiter</div>
                  <div className="text-[10px] text-[#778397]">Taylor Brooks</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('Admin', '/admin')}
                  className="p-2.5 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] text-left transition-all"
                >
                  <div className="text-xs font-semibold text-[#F3F5F9]">Admin</div>
                  <div className="text-[10px] text-[#778397]">Demo Admin</div>
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#252C39] w-full" />
              <span className="bg-[#090B10] px-3 text-[10px] uppercase font-bold text-[#778397] absolute">
                Or enter custom credentials
              </span>
            </div>

            {/* Standard Login Form */}
            <form onSubmit={handleStandardSubmit} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#A3ADBD]">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#11151D] border border-[#252C39] focus:border-[#6487FF] rounded-lg px-3.5 py-2 text-sm text-[#F3F5F9] outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#778397] hover:text-[#F3F5F9]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A3ADBD] mb-1.5">Workspace Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#11151D] border border-[#252C39] rounded-lg px-3 py-2 text-sm text-[#F3F5F9] outline-none"
                >
                  <option value="Candidate">Candidate</option>
                  <option value="Reviewer">Reviewer</option>
                  <option value="Recruiter">Recruiter</option>
                  <option value="Admin">Administrator</option>
                </select>
              </div>

              <Button type="submit" variant="primary" className="w-full" size="md">
                Sign In to Workspace
              </Button>
            </form>

            <div className="text-center text-xs text-[#A3ADBD] pt-2">
              Don't have a demonstration account?{' '}
              <Link to="/register" className="text-[#6487FF] hover:underline font-medium">
                Create one
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
