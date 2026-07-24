import React from 'react';
import {
  Search,
  Bell,
  Plus,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function DashboardHeader({
  activeTab,
  onSelectTab,
  onNavigateToLanding
}) {

  const titles = {
    overview: {
      title: "Dashboard Overview",
      subtitle: "Welcome back! Let's build resumes that stand out ✨"
    },

    "new-tailoring": {
      title: "New Tailoring Session",
      subtitle: "Customize your resume with AI while staying truthful."
    },

    history: {
      title: "Application History",
      subtitle: "Track every resume you've tailored."
    },

    profile: {
      title: "Profile & Resume Manager",
      subtitle: "Manage your resumes, skills and preferences."
    }
  };

  const current = titles[activeTab] || titles.overview;

  return (

    <header
      className="
      h-24
      px-8
      flex
      items-center
      justify-between
      sticky
      top-0
      z-30
      bg-white/30
      backdrop-blur-2xl
      border-b
      border-white/40
      "
    >

      {/* LEFT */}

      <div>

        <h1 className="text-3xl font-black text-[#3F3A36]">

          {current.title}

        </h1>

        <p className="text-sm text-[#695956] mt-1">

          {current.subtitle}

        </p>

        <div
          className="
          inline-flex
          items-center
          gap-2
          mt-3
          px-3
          py-1
          rounded-full
          bg-[#FDF4EC]
          border
          border-[#F4C95D]
          text-[#F26478]
          text-xs
          font-semibold
          "
        >

          <ShieldCheck size={14} />

          Truthful AI Mode

        </div>

      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-4">

        {/* SEARCH */}

        <div className="relative hidden lg:block">

          <Search
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-[#695956]
            "
            size={18}
          />

          <input

            type="text"

            placeholder="Search resumes, companies..."

            className="
            w-80
            pl-11
            pr-4
            py-3
            rounded-2xl
            bg-white/50
            backdrop-blur-xl
            border
            border-white/50
            outline-none
            focus:border-[#F26478]
            "

          />

        </div>

        {/* NOTIFICATION */}

        <button
          className="
          relative
          w-11
          h-11
          rounded-2xl
          bg-white/50
          backdrop-blur-xl
          border
          border-white/40
          hover:scale-105
          transition
          "
        >

          <Bell
            className="mx-auto text-[#695956]"
            size={18}
          />

          <span
            className="
            absolute
            top-2
            right-2
            w-2.5
            h-2.5
            rounded-full
            bg-[#F26478]
            "
          />

        </button>

        {/* LANDING */}

        <button

          onClick={onNavigateToLanding}

          className="
          hidden
          sm:flex
          items-center
          gap-2
          px-5
          py-3
          rounded-2xl
          bg-white/50
          border
          border-white/40
          hover:bg-white
          transition
          text-[#695956]
          font-semibold
          "

        >

          Landing Page

          <ExternalLink size={16} />

        </button>

        {/* NEW TAILORING */}

        {activeTab !== "new-tailoring" && (

          <button

            onClick={() => onSelectTab("new-tailoring")}

            className="
            flex
            items-center
            gap-2
            px-6
            py-3
            rounded-2xl
            electric-gradient-bg
            text-white
            font-bold
            shadow-xl
            shadow-pink-300/40
            hover:scale-105
            transition
            "

          >

            <Plus size={18} />

            <span>

              New Tailoring

            </span>

          </button>

        )}

      </div>

    </header>

  );

}