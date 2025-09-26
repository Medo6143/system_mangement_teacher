import React from 'react';
import { Menu } from 'lucide-react';

type TabType = 'dashboard' | 'students' | 'analytics' | 'archives';

interface HeaderProps {
  activeTab: TabType;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onMenuClick }) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'لوحة التحكم';
      case 'students':
        return 'إدارة الطلاب';
      case 'analytics':
        return 'التقارير والتحليل';
      case 'archives':
        return 'الأرشيف';
      default:
        return 'لوحة التحكم';
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4 space-x-reverse">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-yellow-600 bg-clip-text text-transparent">
            {getTabTitle()}
          </h1>
        </div>

        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="hidden sm:block">
            <span className="text-sm bg-gradient-to-r from-blue-100 to-yellow-100 text-blue-800 px-3 py-1 rounded-full font-medium">
              النظام التعليمي المصري
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;