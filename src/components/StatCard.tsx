import React from 'react';
import { Video as LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: 'blue' | 'yellow' | 'green' | 'purple' | 'red';
  description?: string;
  trend?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  description,
  trend 
}) => {
  const colorClasses = {
    blue: {
      gradient: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      icon: 'text-blue-600',
      border: 'border-blue-200'
    },
    yellow: {
      gradient: 'from-yellow-500 to-yellow-600',
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      icon: 'text-yellow-600',
      border: 'border-yellow-200'
    },
    green: {
      gradient: 'from-green-500 to-green-600',
      bg: 'bg-green-50',
      text: 'text-green-700',
      icon: 'text-green-600',
      border: 'border-green-200'
    },
    purple: {
      gradient: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      icon: 'text-purple-600',
      border: 'border-purple-200'
    },
    red: {
      gradient: 'from-red-500 to-red-600',
      bg: 'bg-red-50',
      text: 'text-red-700',
      icon: 'text-red-600',
      border: 'border-red-200'
    }
  };

  const colors = colorClasses[color];

  return (
    <div className={`
      bg-white rounded-xl p-6 shadow-lg border ${colors.border} 
      transform hover:scale-105 transition-all duration-200 
      hover:shadow-xl relative overflow-hidden group
    `}>
      {/* Background decoration */}
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${colors.gradient} opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500`} />
      
      <div className="relative">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
          </div>
          <div className={`${colors.bg} p-3 rounded-xl`}>
            <Icon className={`w-6 h-6 ${colors.icon}`} />
          </div>
        </div>
        
        {description && (
          <p className="text-xs text-gray-500 mb-2">{description}</p>
        )}
        
        {trend && (
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${colors.text} ${colors.bg} px-2 py-1 rounded-full`}>
              {trend}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;