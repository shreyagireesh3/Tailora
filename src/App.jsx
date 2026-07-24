import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingHero from './components/LandingHero';
import HowItWorks from './components/HowItWorks';
import FeaturePreview from './components/FeaturePreview';
import InteractiveDemo from './components/InteractiveDemo';
import Footer from './components/Footer';

// Dashboard components
import Sidebar from './components/dashboard/Sidebar';
import DashboardHeader from './components/dashboard/DashboardHeader';
import OverviewTab from './components/dashboard/OverviewTab';
import NewTailoringTab from './components/dashboard/NewTailoringTab';
import HistoryTab from './components/dashboard/HistoryTab';
import ProfileTab from './components/dashboard/ProfileTab';

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'dashboard'
  const [dashboardTab, setDashboardTab] = useState('overview'); // 'overview' | 'new-tailoring' | 'history' | 'profile'
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleNavigate = (view, tab = 'overview') => {
    setCurrentView(view);
    if (tab) {
      setDashboardTab(tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      
      {currentView === 'landing' ? (
        /* PUBLIC SAAS LANDING PAGE */
        <div className="flex-1 flex flex-col">
          <Navbar onNavigate={handleNavigate} currentView={currentView} />
          
          <main className="flex-1">
            <LandingHero onNavigate={handleNavigate} />
            <HowItWorks onNavigate={handleNavigate} />
            <FeaturePreview onNavigate={handleNavigate} />
            <InteractiveDemo onNavigate={handleNavigate} />
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>
      ) : (
        /* DASHBOARD SHELL LAYOUT */
        <div className="flex-1 flex min-h-screen">
          
          {/* Sidebar */}
          <Sidebar
            activeTab={dashboardTab}
            onSelectTab={(tab) => setDashboardTab(tab)}
            onNavigateToLanding={() => handleNavigate('landing')}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />

          {/* Main Dashboard Workspace */}
          <div className="flex-1 flex flex-col min-w-0 bg-slate-50">
            <DashboardHeader
              activeTab={dashboardTab}
              onSelectTab={(tab) => setDashboardTab(tab)}
              onNavigateToLanding={() => handleNavigate('landing')}
            />

            <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {dashboardTab === 'overview' && <OverviewTab onSelectTab={(tab) => setDashboardTab(tab)} />}
              {dashboardTab === 'new-tailoring' && <NewTailoringTab onSelectTab={(tab) => setDashboardTab(tab)} />}
              {dashboardTab === 'history' && <HistoryTab onSelectTab={(tab) => setDashboardTab(tab)} />}
              {dashboardTab === 'profile' && <ProfileTab />}
            </main>
          </div>

        </div>
      )}

    </div>
  );
}
