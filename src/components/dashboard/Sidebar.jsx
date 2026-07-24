import React from 'react';
import {
  LayoutDashboard,
  History,
  User,
  PlusCircle,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

import logo from "/logo.png";
import { USER_PROFILE } from '../../data/sampleData';

export default function Sidebar({
  activeTab,
  onSelectTab,
  onNavigateToLanding,
  isCollapsed,
  onToggleCollapse
}) {

  const navItems = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'new-tailoring',
      label: 'New Tailoring',
      icon: PlusCircle,
      badge: 'Active'
    },
    {
      id: 'history',
      label: 'Application History',
      icon: History
    },
    {
      id: 'profile',
      label: 'Profile & Resumes',
      icon: User
    }
  ];

  return (

    <aside
      className={`

      m-4
      rounded-3xl
      bg-white/25
      backdrop-blur-2xl
      border
      border-white/40
      shadow-2xl
      flex
      flex-col
      justify-between
      transition-all
      duration-300
      shrink-0

      ${isCollapsed ? 'w-20' : 'w-72'}

      `}
    >

      {/* TOP */}

      <div>

        <div className="h-20 px-5 flex items-center justify-between">

          {!isCollapsed && (

            <div
              onClick={onNavigateToLanding}
              className="flex items-center gap-3 cursor-pointer"
            >

              <img
                src={logo}
                alt="Tailora"
                className="w-11 h-11 rounded-xl shadow-lg"
              />

              <div>

                <h1 className="font-black text-2xl electric-gradient-text tracking-tight">
                  Tailora
                </h1>

                <p className="text-xs text-[#695956]">
                  Craft your resume.
                </p>

              </div>

            </div>

          )}

          {isCollapsed && (

            <img
              src={logo}
              alt="logo"
              className="w-10 h-10 mx-auto rounded-xl"
            />

          )}

          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex w-8 h-8 rounded-xl bg-white/50 hover:bg-white items-center justify-center transition"
          >

            {isCollapsed
              ? <ChevronRight size={18} />
              : <ChevronLeft size={18} />
            }

          </button>

        </div>

        {/* LANDING */}

        <div className="px-4">

          <button

            onClick={onNavigateToLanding}

            className={`
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            rounded-2xl
            text-sm
            font-semibold
            text-[#695956]
            hover:bg-white/40
            transition

            ${isCollapsed ? 'justify-center' : ''}
            `}

          >

            <ArrowLeft
              className="text-[#F26478]"
              size={18}
            />

            {!isCollapsed &&
              <span>Landing Page</span>
            }

          </button>

        </div>

        {/* NAVIGATION */}

        <nav className="mt-6 px-4 space-y-3">

          {navItems.map((item) => {

            const Icon = item.icon;
            const active = activeTab === item.id;

            return (

              <button

                key={item.id}

                onClick={() => onSelectTab(item.id)}

                className={`
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-2xl
                font-semibold
                transition-all

                ${active
                    ? 'electric-gradient-bg text-white shadow-xl shadow-pink-300/40'
                    : 'text-[#695956] hover:bg-white/40 hover:text-[#F26478]'
                  }

                ${isCollapsed ? 'justify-center' : ''}
                `}

              >

                <Icon size={20} />

                {!isCollapsed &&

                  <span className="flex-1 text-left">

                    {item.label}

                  </span>

                }

                {!isCollapsed && item.badge &&

                  <span
                    className="
                  px-2
                  py-1
                  rounded-full
                  text-[10px]
                  font-bold
                  bg-[#F26478]/15
                  text-[#F26478]
                  "
                  >

                    {item.badge}

                  </span>

                }

              </button>

            )

          })}

        </nav>

      </div>

      {/* PROFILE */}

      <div className="p-4">

        {!isCollapsed ?

          (

            <div
              className="
          bg-white/40
          backdrop-blur-xl
          rounded-3xl
          border
          border-white/40
          p-4
          flex
          items-center
          justify-between
          shadow-lg
          "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
              w-11
              h-11
              rounded-full
              electric-gradient-bg
              text-white
              font-bold
              flex
              items-center
              justify-center
              "
                >

                  AR

                </div>

                <div>

                  <div className="font-bold text-[#3F3A36]">

                    {USER_PROFILE.name}

                  </div>

                  <div className="text-xs text-[#695956]">

                    {USER_PROFILE.title}

                  </div>

                </div>

              </div>

              <ShieldCheck
                className="text-emerald-500"
                size={18}
              />

            </div>

          )

          :

          (

            <div
              className="
          w-12
          h-12
          rounded-full
          electric-gradient-bg
          mx-auto
          flex
          items-center
          justify-center
          text-white
          font-bold
          "
            >

              AR

            </div>

          )}

      </div>

    </aside>

  );

}