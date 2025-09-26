import React from 'react';
import { useData } from '../contexts/DataContext';
import { BarChart3, Archive, TrendingUp, Award } from 'lucide-react';

const Analytics: React.FC = () => {
  const { students, totalSalary, totalPaid, archiveMonth } = useData();

  const pendingStudents = students.filter(s => s.payment_status === 'pending');
  const paidStudents = students.filter(s => s.payment_status === 'paid');
  
  const averageSalary = students.length > 0 
    ? (totalSalary + totalPaid) / students.length 
    : 0;

  const completionRate = students.length > 0 
    ? (paidStudents.length / students.length) * 100 
    : 0;

  const maxSalary = students.length > 0 
    ? Math.max(...students.map(s => s.salary)) 
    : 0;

  const minSalary = students.length > 0 
    ? Math.min(...students.map(s => s.salary)) 
    : 0;

  // Group students by subject
  const subjectStats = students.reduce((acc, student) => {
    const subject = student.subject || 'غير محدد';
    if (!acc[subject]) {
      acc[subject] = { paid: 0, pending: 0, totalAmount: 0 };
    }
    
    if (student.payment_status === 'paid') {
      acc[subject].paid += 1;
    } else {
      acc[subject].pending += 1;
    }
    acc[subject].totalAmount += student.salary;
    
    return acc;
  }, {} as Record<string, { paid: number; pending: number; totalAmount: number }>);

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">متوسط الراتب</p>
              <p className="text-2xl font-bold text-blue-600">{averageSalary.toFixed(0)} جنيه</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">نسبة الإنجاز</p>
              <p className="text-2xl font-bold text-green-600">{completionRate.toFixed(1)}%</p>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">أعلى راتب</p>
              <p className="text-2xl font-bold text-purple-600">{maxSalary.toFixed(0)} جنيه</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-xl">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">أدنى راتب</p>
              <p className="text-2xl font-bold text-yellow-600">{minSalary.toFixed(0)} جنيه</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-xl">
              <BarChart3 className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Subject Analysis */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">التحليل حسب المادة</h3>
        
        {Object.keys(subjectStats).length === 0 ? (
          <p className="text-gray-500 text-center py-8">لا توجد بيانات للتحليل</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(subjectStats).map(([subject, stats]) => {
              const total = stats.paid + stats.pending;
              const paidPercentage = total > 0 ? (stats.paid / total) * 100 : 0;
              
              return (
                <div key={subject} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-lg font-semibold text-gray-800">{subject}</h4>
                    <span className="text-sm text-gray-600">{stats.totalAmount.toFixed(0)} جنيه</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">إجمالي الطلاب</p>
                      <p className="text-xl font-bold text-blue-600">{total}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">مدفوع</p>
                      <p className="text-xl font-bold text-green-600">{stats.paid}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">معلق</p>
                      <p className="text-xl font-bold text-yellow-600">{stats.pending}</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${paidPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-left">{paidPercentage.toFixed(1)}% مكتمل</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Archive Management */}
      <div className="bg-gradient-to-r from-blue-600 to-yellow-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2 flex items-center">
              <Archive className="w-6 h-6 ml-2" />
              إدارة الشهر
            </h3>
            <p className="text-lg opacity-90 mb-4">
              أرشف بيانات الشهر الحالي وابدأ شهراً جديداً
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm opacity-90">
              <div>• سيتم حفظ جميع بيانات الطلاب</div>
              <div>• ستتم إعادة تعيين حالات الدفع</div>
              <div>• سيبدأ شهر جديد بنفس الطلاب</div>
              <div>• ستحفظ الإحصائيات للمراجعة</div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={archiveMonth}
              className="bg-white hover:bg-gray-100 text-blue-600 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg"
            >
              أرشفة الشهر الحالي
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;