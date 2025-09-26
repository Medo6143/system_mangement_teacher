import React from 'react';
import { useData } from '../contexts/DataContext';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  DollarSign,
  TrendingUp,
  Calendar,
  BookOpen,
  Award
} from 'lucide-react';
import StatCard from './StatCard';

const DashboardOverview: React.FC = () => {
  const { students, totalSalary, totalPaid, currentMonth } = useData();

  const pendingStudents = students.filter(s => s.payment_status === 'pending');
  const paidStudents = students.filter(s => s.payment_status === 'paid');
  const progressPercentage = totalSalary > 0 ? (totalPaid / (totalSalary + totalPaid)) * 100 : 0;

  const stats = [
    {
      title: 'إجمالي الطلاب',
      value: students.length.toString(),
      icon: Users,
      color: 'blue' as const,
      description: 'طلاب نشطون هذا الشهر',
      trend: '+5%'
    },
    {
      title: 'مدفوعات معلقة',
      value: pendingStudents.length.toString(),
      icon: Clock,
      color: 'yellow' as const,
      description: 'طلاب بانتظار الدفع',
      trend: '-2%'
    },
    {
      title: 'مدفوعات مكتملة',
      value: paidStudents.length.toString(),
      icon: CheckCircle,
      color: 'green' as const,
      description: 'طلاب تم دفعهم',
      trend: '+12%'
    },
    {
      title: 'إجمالي الإيرادات',
      value: `${totalPaid.toFixed(0)} جنيه`,
      icon: DollarSign,
      color: 'purple' as const,
      description: `من أصل ${(totalSalary + totalPaid).toFixed(0)} جنيه`,
      trend: '+8%'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-yellow-500 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">  مرحباً بعودتك استاذ وائل</h2>
            <p className="text-xl opacity-90">إليك نظرة سريعة على أداءك هذا الشهر</p>
            <div className="flex items-center space-x-4 space-x-reverse mt-4">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{currentMonth}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Award className="w-5 h-5" />
                <span className="font-medium">معلم خبير</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <BookOpen className="w-32 h-32 opacity-20" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Progress Section */}
      <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">تقدم الدفعات لهذا الشهر</h3>
          <div className="flex items-center space-x-2 space-x-reverse">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium text-green-600">+{progressPercentage.toFixed(1)}%</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between text-lg">
            <span className="font-semibold">تم الدفع: {totalPaid.toFixed(0)} جنيه</span>
            <span className="text-gray-600">المتبقي: {totalSalary.toFixed(0)} جنيه</span>
          </div>
          
          <div className="relative">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-yellow-500 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white drop-shadow-lg">
                {progressPercentage.toFixed(1)}% مكتمل
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Egyptian Education Context */}
      <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-2xl p-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-yellow-800 mb-4">💡 هل تعلم؟</h3>
          <p className="text-lg text-yellow-700 leading-relaxed max-w-4xl mx-auto">
            النظام التعليمي المصري يخدم أكثر من 25 مليون طالب، ويضم أكثر من مليون معلم. 
            المعلمون المصريون معروفون بتفانيهم وخبرتهم العالية في التدريس، ويلعبون دوراً محورياً 
            في تشكيل مستقبل الأجيال القادمة.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;