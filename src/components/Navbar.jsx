import React from 'react';
import { Sparkles, LayoutDashboard, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Navbar({ onNavigate, currentView }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">

        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img
            src="/logo.png"
            alt="Tailora Logo"
            className="w-16 h-19 object-contain"
          />
          <div>
            <div className="flex items-center gap-1.5">

              <span className="font-extrabold text-2xl tracking-tight">
                <span style={{ color: "#F26478" }}>T</span>
                <span style={{ color: "#80C3DF" }}>a</span>
                <span style={{ color: "#DCE94B" }}>i</span>
                <span style={{ color: "#F26478" }}>l</span>
                <span style={{ color: "#F4C95D" }}>o</span>
                <span style={{ color: "#80C3DF" }}>r</span>
                <span style={{ color: "#F26478" }}>a</span>

              </span>
            </div>
            <p className="text-[13px] text-slate-500 font-medium hidden sm:block">Craft your resume. Fit the opportunity.</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
          <a href="#features" className="hover:text-blue-600 transition-colors">Feature Preview</a>
          <a href="#live-demo" className="hover:text-blue-600 transition-colors">Interactive Demo</a>
        </nav>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('dashboard', 'overview')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${currentView === 'dashboard'
              ? 'bg-slate-100 text-slate-900 border border-slate-300'
              : 'text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
          >
            <LayoutDashboard className="w-4 h-4 text-blue-600" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate('dashboard', 'new-tailoring')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white electric-gradient-bg electric-gradient-hover shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all"
          >
            <span>Tailor My Resume</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
}
