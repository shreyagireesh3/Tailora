import React from 'react';
import {
  FileText,
  TrendingUp,
  Send,
  ShieldCheck,
  Plus,
  ArrowRight,
  Eye,
  Download,
  Sparkles,
  Zap,
  Award,
  Star,
  Target,
  Briefcase,
  Clock,
  CheckCircle2,
  BarChart3,
  Brain,
  Rocket,
  ChevronRight
} from 'lucide-react';

import { HISTORY_ITEMS } from '../../data/sampleData';

export default function OverviewTab({ onSelectTab }) {
  const stats = [
    {
      title: 'Tailored Resumes',
      value: '14',
      subtitle: '+3 this week',
      icon: FileText,
      gradient: 'from-pink-400 to-rose-500',
      bg: 'from-pink-50 to-rose-50',
    },
    {
      title: 'ATS Match',
      value: '92%',
      subtitle: '+28% average',
      icon: TrendingUp,
      gradient: 'from-sky-400 to-cyan-500',
      bg: 'from-sky-50 to-cyan-50',
    },
    {
      title: 'Applications',
      value: '4',
      subtitle: '2 interviews',
      icon: Briefcase,
      gradient: 'from-yellow-400 to-orange-400',
      bg: 'from-yellow-50 to-orange-50',
    },
    {
      title: 'Truth Score',
      value: '100%',
      subtitle: 'No hallucinations',
      icon: ShieldCheck,
      gradient: 'from-lime-400 to-emerald-500',
      bg: 'from-lime-50 to-emerald-50',
    },
  ];

  const quickActions = [
    {
      title: 'New Tailoring',
      desc: 'Optimize resume',
      icon: Rocket,
      color: 'from-pink-500 to-rose-500',
      action: () => onSelectTab('new-tailoring'),
    },
    {
      title: 'History',
      desc: 'Past resumes',
      icon: Clock,
      color: 'from-sky-500 to-cyan-500',
      action: () => onSelectTab('history'),
    },
    {
      title: 'Profile',
      desc: 'Manage resume',
      icon: Target,
      color: 'from-yellow-400 to-orange-500',
      action: () => onSelectTab('profile'),
    },
    {
      title: 'Insights',
      desc: 'Performance',
      icon: BarChart3,
      color: 'from-lime-500 to-green-500',
      action: () => { },
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Resume Master',
      text: '14 tailored resumes',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: CheckCircle2,
      title: '100% Truthful',
      text: 'Verified AI',
      color: 'bg-lime-100 text-lime-600',
    },
    {
      icon: Star,
      title: '92% ATS',
      text: 'Excellent optimization',
      color: 'bg-yellow-100 text-yellow-600',
    },
  ];

  return (
    <div className="space-y-8">

      {/* ================= HERO ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-400 via-rose-300 to-sky-300 p-8 text-white shadow-2xl">

        <div className="absolute -right-20 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-44 w-44 rounded-full bg-yellow-300/30 blur-3xl" />
        <div className="absolute right-20 bottom-10 h-24 w-24 rounded-full bg-lime-300/30 blur-2xl" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-10">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-xl border border-white/30">
              <Sparkles className="w-4 h-4" />
              Tailora AI Workspace
            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight">
              Design resumes that
              <br />
              actually get interviews.
            </h1>

            <p className="mt-5 max-w-xl text-white/90 leading-7">
              Tailora intelligently compares your resume against every job
              description while keeping every achievement truthful and ATS
              friendly.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => onSelectTab('new-tailoring')}
                className="flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-slate-900 shadow-xl transition hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                Start Tailoring
              </button>

              <button
                onClick={() => onSelectTab('history')}
                className="flex items-center gap-2 rounded-2xl border border-white/40 bg-white/10 px-6 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/20"
              >
                View History
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

          <div className="flex flex-col justify-center">

            <div className="rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 p-7 w-80">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-white/80">
                    Average ATS Score
                  </p>

                  <h2 className="text-6xl font-black mt-2">
                    92%
                  </h2>

                </div>

                <div className="h-20 w-20 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                  <TrendingUp className="w-9 h-9" />
                </div>

              </div>

              <div className="mt-8 h-3 rounded-full bg-white/20 overflow-hidden">

                <div className="h-full w-[92%] rounded-full bg-white" />

              </div>

              <div className="mt-4 flex justify-between text-sm text-white/80">
                <span>64%</span>
                <span>92%</span>
              </div>

            </div>

          </div>

        </div>

      </div>
      {/* ================= STATS ================= */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-3xl bg-gradient-to-br ${item.bg} border border-white shadow-lg p-6 transition hover:-translate-y-1 hover:shadow-2xl`}
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-4xl font-black text-slate-800">
                    {item.value}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {item.subtitle}
                  </p>
                </div>

                <div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-r ${item.gradient} text-white flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-7 h-7" />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* ================= QUICK ACTIONS ================= */}

      <div>

        <div className="flex items-center justify-between mb-5">

          <div>

            <h2 className="text-2xl font-black text-slate-800">
              Quick Actions
            </h2>

            <p className="text-slate-500">
              Jump into your most common tasks
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                onClick={action.action}
                className="group rounded-3xl bg-white p-6 shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition text-left"
              >
                <div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-r ${action.color} text-white flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="mt-5 font-bold text-lg text-slate-800">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {action.desc}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-slate-700 group-hover:text-pink-500 transition">
                  Open
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}

        </div>

      </div>

      {/* ================= ACHIEVEMENTS ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-7">

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-2xl font-black text-slate-800">
              Your Achievements
            </h2>

            <p className="text-slate-500">
              Keep building your resume journey.
            </p>

          </div>

          <Brain className="w-8 h-8 text-pink-400" />

        </div>

        <div className="grid md:grid-cols-3 gap-5">

          {achievements.map((badge) => {
            const Icon = badge.icon;

            return (
              <div
                key={badge.title}
                className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-5 hover:shadow-lg transition"
              >
                <div
                  className={`h-14 w-14 rounded-2xl flex items-center justify-center ${badge.color}`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="mt-5 font-bold text-lg text-slate-800">
                  {badge.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {badge.text}
                </p>

              </div>
            );
          })}

        </div>

      </div>
      {/* ================= RECENT TAILORING ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl overflow-hidden">

        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100">

          <div>

            <h2 className="text-2xl font-black text-slate-800">
              Recent Tailoring Sessions
            </h2>

            <p className="text-slate-500 mt-1">
              Your latest optimized resumes.
            </p>

          </div>

          <button
            onClick={() => onSelectTab('history')}
            className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 font-semibold hover:bg-slate-200 transition"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

        <div className="divide-y divide-slate-100">

          {HISTORY_ITEMS.map((item) => (

            <div
              key={item.id}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-7 hover:bg-pink-50/30 transition"
            >

              <div className="flex items-center gap-5">

                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-pink-100 to-sky-100 flex items-center justify-center text-3xl shadow">
                  {item.logo}
                </div>

                <div>

                  <h3 className="font-bold text-lg text-slate-800">
                    {item.role}
                  </h3>

                  <p className="text-slate-500">
                    {item.company}
                  </p>

                  <div className="flex items-center gap-3 mt-3 flex-wrap">

                    <span className="text-xs bg-slate-100 rounded-full px-3 py-1">
                      {item.date}
                    </span>

                    <span
                      className={`text-xs font-bold rounded-full px-3 py-1 border ${item.badgeColor}`}
                    >
                      {item.status}
                    </span>

                  </div>

                </div>

              </div>

              <div className="flex flex-col lg:items-end gap-4">

                <div className="flex items-center gap-3">

                  <span className="text-slate-400 line-through font-semibold">
                    {item.scoreBefore}%
                  </span>

                  <ArrowRight className="w-4 h-4 text-slate-400" />

                  <span className="rounded-full bg-emerald-100 text-emerald-700 font-bold px-4 py-2">
                    {item.scoreAfter}%
                  </span>

                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => onSelectTab('history')}
                    className="rounded-xl border border-slate-200 p-3 hover:bg-pink-50 hover:text-pink-500 transition"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() =>
                      alert(
                        `Downloaded tailored PDF for ${item.company}`
                      )
                    }
                    className="rounded-xl border border-slate-200 p-3 hover:bg-sky-50 hover:text-sky-500 transition"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}