import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Button } from '../../components/common/Button';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#171C26] border border-[#252C39] flex items-center justify-center text-[#F07883] mx-auto shadow-xl">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-[#F07883] uppercase tracking-wider">
              Error 404
            </div>
            <h1 className="text-3xl font-extrabold text-[#F3F5F9]">
              Page Not Found
            </h1>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              The route you requested does not exist or has moved in the demonstration environment.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link to="/">
              <Button variant="primary" icon={Home}>
                Return Home
              </Button>
            </Link>
            <Link to="/candidates">
              <Button variant="outline">
                Candidate Directory
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
