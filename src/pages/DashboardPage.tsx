import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardOverview from '../components/DashboardOverview';
import StudentManagement from '../components/StudentManagement';
import Analytics from '../components/Analytics';
import Archives from '../components/Archives';
import { Menu, X } from 'lucide-react';

type TabType = 'dashboard' | 'students' | 'analytics' | 'archives';

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'students':
        return <StudentManagement />;
      case 'analytics':
        return <Analytics />;
      case 'archives':
        return <Archives />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="lg:mr-64 min-h-screen">
        {/* Header */}
        <Header 
          activeTab={activeTab}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Content */}
        <main className="p-4 md:p-6 lg:p-8">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;