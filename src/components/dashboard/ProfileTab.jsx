import React from "react";
import {
  ShieldCheck,
  Mail,
  MapPin,
  Briefcase,
  Sparkles,
  TrendingUp,
  Award,
  Star,
  FileText,
  Upload,
  CheckCircle2,
  Sliders,
  Brain
} from "lucide-react";

import { USER_PROFILE } from "../../data/sampleData";

export default function ProfileTab() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">

      {/* ================= HERO ================= */}

      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-pink-400 via-rose-300 to-sky-300 shadow-2xl">

        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-yellow-300/30 blur-3xl" />

        <div className="relative z-10 p-10 flex flex-col xl:flex-row justify-between gap-10">

          <div className="flex gap-6">

            <div className="h-28 w-28 rounded-[28px] bg-white text-pink-500 flex items-center justify-center text-5xl font-black shadow-2xl">

              AR

            </div>

            <div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 px-4 py-2 text-white">

                <Sparkles className="w-4 h-4" />

                Tailora Verified Profile

              </div>

              <h1 className="mt-6 text-5xl font-black text-white">

                {USER_PROFILE.name}

              </h1>

              <p className="mt-2 text-xl text-white/90">

                {USER_PROFILE.title}

              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                <span className="rounded-full bg-white/20 px-4 py-2 backdrop-blur-xl text-white flex items-center gap-2">

                  <ShieldCheck className="w-4 h-4" />

                  Verified Candidate

                </span>

                <span className="rounded-full bg-white/20 px-4 py-2 backdrop-blur-xl text-white">

                  {USER_PROFILE.experienceYears} Years Experience

                </span>

              </div>

            </div>

          </div>

          <div className="w-full max-w-sm">

            <div className="rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 p-7">

              <p className="text-white/80 text-sm">
                ATS Readiness
              </p>

              <h2 className="text-6xl font-black text-white mt-3">

                94%

              </h2>

              <div className="mt-8 h-3 rounded-full bg-white/20 overflow-hidden">

                <div className="h-full w-[94%] rounded-full bg-white" />

              </div>

              <div className="mt-6 space-y-3">

                <div className="flex items-center gap-3 text-white">

                  <TrendingUp className="w-5 h-5" />

                  Excellent Resume Quality

                </div>

                <div className="flex items-center gap-3 text-white">

                  <Award className="w-5 h-5" />

                  Verified Skills

                </div>

                <div className="flex items-center gap-3 text-white">

                  <Brain className="w-5 h-5" />

                  AI Ready Profile

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= CONTACT ================= */}

      <div className="grid lg:grid-cols-3 gap-6">

        <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-6">

          <Mail className="w-10 h-10 text-pink-500" />

          <p className="mt-5 text-xs uppercase tracking-wider text-slate-400">

            Email

          </p>

          <h3 className="mt-2 font-bold text-slate-800">

            {USER_PROFILE.email}

          </h3>

        </div>

        <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-6">

          <MapPin className="w-10 h-10 text-sky-500" />

          <p className="mt-5 text-xs uppercase tracking-wider text-slate-400">

            Location

          </p>

          <h3 className="mt-2 font-bold text-slate-800">

            {USER_PROFILE.location}

          </h3>

        </div>

        <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-6">

          <Briefcase className="w-10 h-10 text-lime-500" />

          <p className="mt-5 text-xs uppercase tracking-wider text-slate-400">

            Target Role

          </p>

          <h3 className="mt-2 font-bold text-slate-800">

            {USER_PROFILE.targetRoles[0]}

          </h3>

        </div>

      </div>
      {/* ================= RESUME VAULT ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-8">

        <div className="flex flex-col lg:flex-row justify-between gap-6">

          <div>

            <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">

              <FileText className="w-7 h-7 text-pink-500" />

              Resume Vault

            </h2>

            <p className="mt-2 text-slate-500">
              Your verified master resume used by Tailora AI.
            </p>

          </div>

          <button className="rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold px-6 py-4 shadow-lg hover:scale-105 transition">

            <Upload className="w-5 h-5 inline mr-2" />

            Upload Resume

          </button>

        </div>

        <div className="mt-8 rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50 via-white to-sky-50 p-7">

          <div className="flex flex-col lg:flex-row justify-between gap-6">

            <div className="flex gap-5">

              <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 text-white flex items-center justify-center font-black">

                PDF

              </div>

              <div>

                <h3 className="text-xl font-black text-slate-800">

                  {USER_PROFILE.baseResumeName}

                </h3>

                <p className="mt-2 text-slate-500">

                  Updated {USER_PROFILE.lastUpdated}

                </p>

              </div>

            </div>

            <span className="self-start rounded-full bg-lime-100 text-lime-700 px-4 py-2 font-bold flex items-center gap-2">

              <CheckCircle2 className="w-4 h-4" />

              Primary Resume

            </span>

          </div>

        </div>

      </div>

      {/* ================= ACHIEVEMENTS ================= */}

      <div className="grid lg:grid-cols-3 gap-6">

        {[
          {
            title: "14",
            subtitle: "Tailored Resumes",
            color: "from-pink-400 to-rose-500",
            icon: FileText,
          },
          {
            title: "92%",
            subtitle: "Average ATS",
            color: "from-sky-400 to-cyan-500",
            icon: TrendingUp,
          },
          {
            title: "100%",
            subtitle: "Truth Verified",
            color: "from-lime-400 to-emerald-500",
            icon: ShieldCheck,
          },
        ].map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.subtitle}
              className="rounded-3xl bg-white border border-slate-100 shadow-xl p-7"
            >

              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-r ${card.color} flex items-center justify-center text-white`}>

                <Icon className="w-7 h-7" />

              </div>

              <h2 className="mt-6 text-5xl font-black text-slate-800">

                {card.title}

              </h2>

              <p className="mt-2 text-slate-500">

                {card.subtitle}

              </p>

            </div>
          );
        })}

      </div>

      {/* ================= VERIFIED SKILLS ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-8">

        <div className="flex items-center gap-3">

          <Star className="w-7 h-7 text-yellow-500" />

          <h2 className="text-3xl font-black text-slate-800">

            Verified Skills

          </h2>

        </div>

        <div className="mt-8 flex flex-wrap gap-4">

          {USER_PROFILE.primarySkills.map((skill) => (

            <span
              key={skill}
              className="rounded-full bg-gradient-to-r from-pink-100 via-sky-100 to-lime-100 px-5 py-3 font-semibold text-slate-700 border border-white shadow"
            >
              {skill}
            </span>

          ))}

        </div>

      </div>
      {/* ================= TRUTH SETTINGS ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-8">

        <div className="flex items-center gap-3">

          <Sliders className="w-7 h-7 text-pink-500" />

          <div>

            <h2 className="text-3xl font-black text-slate-800">
              Truth & AI Settings
            </h2>

            <p className="text-slate-500 mt-1">
              Tailora never invents achievements. Every suggestion is grounded in
              your verified resume.
            </p>

          </div>

        </div>

        <div className="mt-8 rounded-3xl bg-gradient-to-br from-lime-50 via-white to-sky-50 border border-lime-200 p-7">

          <div className="flex flex-col lg:flex-row justify-between gap-6">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full bg-lime-100 text-lime-700 px-4 py-2 font-bold">

                <ShieldCheck className="w-4 h-4" />

                {USER_PROFILE.truthStrictness}

              </div>

              <h3 className="mt-5 text-2xl font-black text-slate-800">
                Zero Hallucination Mode
              </h3>

              <p className="mt-3 text-slate-600 leading-7 max-w-2xl">
                Every generated bullet point is checked against your uploaded
                resume before Tailora includes it. Skills, tools, dates,
                companies and achievements are never fabricated.
              </p>

            </div>

            <div className="grid gap-4">

              <div className="rounded-2xl bg-white shadow border border-slate-100 px-5 py-4">

                <div className="flex items-center gap-3">

                  <CheckCircle2 className="w-5 h-5 text-lime-500" />

                  Evidence Verification

                </div>

              </div>

              <div className="rounded-2xl bg-white shadow border border-slate-100 px-5 py-4">

                <div className="flex items-center gap-3">

                  <Brain className="w-5 h-5 text-sky-500" />

                  ATS Keyword Intelligence

                </div>

              </div>

              <div className="rounded-2xl bg-white shadow border border-slate-100 px-5 py-4">

                <div className="flex items-center gap-3">

                  <ShieldCheck className="w-5 h-5 text-pink-500" />

                  Fact Validation Enabled

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= SAVE ================= */}

      <div className="flex justify-end">

        <button
          onClick={() => alert("Profile saved successfully!")}
          className="rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-sky-500 px-8 py-4 text-white font-bold shadow-xl hover:scale-105 transition"
        >
          Save Profile Changes
        </button>

      </div>

    </div>
  );
}