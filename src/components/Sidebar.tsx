import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { 
  BarChart3, 
  Users, 
  Archive, 
  Home,
  LogOut,
  User,
  Calendar
} from 'lucide-react';

type TabType = 'dashboard' | 'students' | 'analytics' | 'archives';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const { user, signOut } = useAuth();
  const { currentMonth } = useData();

  const menuItems = [
    { id: 'dashboard' as TabType, icon: Home, label: 'لوحة التحكم', color: 'text-blue-600' },
    { id: 'students' as TabType, icon: Users, label: 'إدارة الطلاب', color: 'text-green-600' },
    { id: 'analytics' as TabType, icon: BarChart3, label: 'التقارير والتحليل', color: 'text-purple-600' },
    { id: 'archives' as TabType, icon: Archive, label: 'الأرشيف', color: 'text-yellow-600' },
  ];

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <>
      <div className={`
        fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-yellow-500">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <h1 className="text-xl font-bold">نظام إدارة الطلاب</h1>
              <p className="text-sm opacity-90">النظام التعليمي المصري</p>
            </div>
            <button 
              onClick={onClose}
              className="lg:hidden text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg"
            >
              ×
            </button>
          </div>
        </div>

        {/* Current Month */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-yellow-50 border-b border-gray-100">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">{currentMonth}</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`
                  w-full flex items-center space-x-3 space-x-reverse px-6 py-4 text-right transition-all duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-50 to-yellow-50 border-l-4 border-blue-500 text-blue-700 font-semibold' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : item.color}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="absolute bottom-0 w-full p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-3 space-x-reverse mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-yellow-500 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {user?.email || 'معلم'}
              </p>
              <p className="text-xs text-gray-500">معلم خبير</p>
            </div>
          </div>
          
          <button
            onClick={signOut}
            className="w-full flex items-center justify-center space-x-2 space-x-reverse px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;