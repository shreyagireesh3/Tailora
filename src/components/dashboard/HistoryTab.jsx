import React, { useMemo, useState } from "react";
import {
  Search,
  Calendar,
  Download,
  Eye,
  ShieldCheck,
  TrendingUp,
  Clock3,
  Sparkles,
  Briefcase,
  ArrowRight,
  Filter,
  Star,
  Trash2,
  Copy,
  CheckCircle2
} from "lucide-react";

import { HISTORY_ITEMS } from "../../data/sampleData";

export default function HistoryTab({ onSelectTab }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredItems = useMemo(() => {
    return HISTORY_ITEMS.filter((item) => {
      const match =
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.role.toLowerCase().includes(searchQuery.toLowerCase());

      if (filterStatus === "all") return match;

      return (
        match &&
        item.status.toLowerCase().includes(filterStatus.toLowerCase())
      );
    });
  }, [searchQuery, filterStatus]);

  const filters = [
    "all",
    "optimized",
    "applied",
    "interview",
    "draft",
  ];

  return (
    <div className="space-y-8">

      {/* ================= HERO ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-cyan-300 to-pink-300 p-8 shadow-2xl text-white">

        <div className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-44 w-44 rounded-full bg-yellow-300/30 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-8">

          <div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 border border-white/30 px-4 py-2 backdrop-blur-xl">

              <Clock3 className="w-4 h-4" />

              Tailoring History

            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight">
              Every resume.
              <br />
              Every improvement.
            </h1>

            <p className="mt-5 max-w-xl text-white/90 leading-7">
              Browse all your Tailora sessions, compare ATS improvements,
              download resumes and continue previous tailoring anytime.
            </p>

          </div>

          <div className="rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 p-7 w-80">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-white/80">
                  Total Sessions
                </p>

                <h2 className="text-6xl font-black mt-2">
                  {HISTORY_ITEMS.length}
                </h2>

              </div>

              <div className="h-20 w-20 rounded-full bg-white/20 flex items-center justify-center">

                <TrendingUp className="w-9 h-9" />

              </div>

            </div>

            <div className="mt-8 flex items-center gap-2 text-sm">

              <Sparkles className="w-4 h-4" />

              Avg ATS Improvement +28%

            </div>

          </div>

        </div>

      </div>

      {/* ================= SEARCH ================= */}

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-6">

        <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between">

          <div className="relative lg:w-96">

            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />

            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or role..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 py-3 outline-none focus:border-pink-400"
            />

          </div>

          <div className="flex flex-wrap gap-3">

            {filters.map((status) => (

              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-5 py-2 rounded-full font-semibold capitalize transition ${filterStatus === status
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
              >
                {status}
              </button>

            ))}

          </div>

        </div>

      </div>
      {/* ================= TIMELINE ================= */}

      <div className="space-y-6">

        {filteredItems.map((item) => (

          <div
            key={item.id}
            className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
          >

            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-br from-pink-100/50 to-sky-100/40 blur-3xl" />

            <div className="relative p-8">

              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">

                {/* LEFT */}

                <div className="flex gap-5">

                  <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-pink-100 via-rose-50 to-sky-100 flex items-center justify-center text-4xl shadow">

                    {item.logo}

                  </div>

                  <div>

                    <div className="flex flex-wrap items-center gap-3">

                      <h2 className="text-2xl font-black text-slate-800">
                        {item.role}
                      </h2>

                      <span
                        className={`px-4 py-1 rounded-full text-xs font-bold border ${item.badgeColor}`}
                      >
                        {item.status}
                      </span>

                    </div>

                    <p className="mt-2 text-slate-500 text-lg">
                      {item.company}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">

                      <span className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm">

                        <Calendar className="w-4 h-4" />

                        {item.date}

                      </span>

                      <span className="flex items-center gap-2 rounded-full bg-lime-100 px-4 py-2 text-sm text-lime-700 font-semibold">

                        <ShieldCheck className="w-4 h-4" />

                        100% Verified

                      </span>

                      <span className="flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm text-sky-700 font-semibold">

                        <Briefcase className="w-4 h-4" />

                        Resume Tailored

                      </span>

                    </div>

                  </div>

                </div>

                {/* RIGHT */}

                <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-6 min-w-[260px]">

                  <p className="text-sm text-slate-500 font-medium">
                    ATS Improvement
                  </p>

                  <div className="mt-4 flex items-center gap-3">

                    <span className="text-2xl text-slate-400 line-through font-bold">
                      {item.scoreBefore}%
                    </span>

                    <ArrowRight className="w-5 h-5 text-slate-400" />

                    <span className="rounded-full bg-emerald-100 px-5 py-2 text-2xl font-black text-emerald-600">
                      {item.scoreAfter}%
                    </span>

                  </div>

                  <div className="mt-5 h-3 rounded-full bg-slate-200 overflow-hidden">

                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pink-500 via-sky-500 to-lime-500"
                      style={{ width: `${item.scoreAfter}%` }}
                    />

                  </div>

                </div>

              </div>

              {/* ACTIONS */}

              <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-slate-100 pt-6">

                <div className="flex flex-wrap gap-3">

                  <button
                    onClick={() => onSelectTab("new-tailoring")}
                    className="flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-3 text-pink-600 font-semibold hover:bg-pink-100 transition"
                  >
                    <Eye className="w-4 h-4" />
                    View Diff
                  </button>

                  <button
                    onClick={() =>
                      alert(`Downloaded tailored PDF for ${item.company}`)
                    }
                    className="flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-3 text-sky-600 font-semibold hover:bg-sky-100 transition"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>

                  <button
                    className="flex items-center gap-2 rounded-xl bg-yellow-50 px-4 py-3 text-yellow-700 font-semibold hover:bg-yellow-100 transition"
                  >
                    <Copy className="w-4 h-4" />
                    Duplicate
                  </button>

                </div>

                <div className="flex flex-wrap gap-3">

                  <button className="rounded-xl bg-lime-50 p-3 hover:bg-lime-100 transition">
                    <Star className="w-5 h-5 text-lime-600" />
                  </button>

                  <button className="rounded-xl bg-rose-50 p-3 hover:bg-rose-100 transition">
                    <Trash2 className="w-5 h-5 text-rose-600" />
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>
      {/* ================= EMPTY STATE ================= */}

      {filteredItems.length === 0 && (

        <div className="rounded-3xl bg-white border border-slate-100 shadow-xl py-20">

          <div className="flex flex-col items-center text-center px-8">

            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-pink-100 via-sky-100 to-lime-100 flex items-center justify-center">

              <Search className="w-10 h-10 text-pink-500" />

            </div>

            <h2 className="mt-8 text-3xl font-black text-slate-800">
              Nothing Found
            </h2>

            <p className="mt-3 max-w-md text-slate-500 leading-7">
              We couldn't find any tailoring sessions matching your search or
              selected filter. Try another keyword or create a new tailored
              resume.
            </p>

            <button
              onClick={() => onSelectTab("new-tailoring")}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-7 py-4 text-white font-bold shadow-lg transition hover:scale-105"
            >
              <Sparkles className="w-5 h-5" />
              Create New Tailoring
            </button>

          </div>

        </div>

      )}

    </div>
  );
}