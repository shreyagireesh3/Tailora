import React from 'react';
import { Sparkles, ShieldCheck, Globe, Share2 } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">

          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="w-9 h-9 rounded-xl electric-gradient-bg flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">Fit<span className="text-blue-400">Craft</span></span>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              AI-powered, 100% truthful resume tailoring platform. Craft your resume to fit every opportunity without hallucinations.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-slate-800/60 w-fit px-3 py-1.5 rounded-lg border border-slate-700">
              <ShieldCheck className="w-4 h-4" /> Truth Check Integrity Standard Active
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Product Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Feature Preview</a></li>
              <li><a href="#live-demo" className="hover:text-white transition-colors">Interactive Demo</a></li>
              <li><button onClick={() => onNavigate('dashboard', 'overview')} className="hover:text-white transition-colors text-left">Dashboard Shell</button></li>
            </ul>
          </div>

          {/* Dashboard Tabs Link */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Dashboard Views</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavigate('dashboard', 'overview')} className="hover:text-white transition-colors text-left">Overview Stats</button></li>
              <li><button onClick={() => onNavigate('dashboard', 'new-tailoring')} className="hover:text-white transition-colors text-left">New Tailoring Session</button></li>
              <li><button onClick={() => onNavigate('dashboard', 'history')} className="hover:text-white transition-colors text-left">Application History</button></li>
              <li><button onClick={() => onNavigate('dashboard', 'profile')} className="hover:text-white transition-colors text-left">User Profile & Base Resumes</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Tailora Inc. All rights reserved. Craft your resume. Fit the opportunity.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Security Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
