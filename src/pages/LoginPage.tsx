import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap, BookOpen, Users, Star } from 'lucide-react';

const LoginPage: React.FC = () => {
  const { user, signIn, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await signIn(email, password);
    } catch (error) {
      // Error is handled by the auth context
    } finally {
      setIsLoading(false);
    }
  };

  const egyptianEducationFacts = [
    {
      icon: <GraduationCap className="w-6 h-6 text-yellow-600" />,
      title: "تاريخ عريق",
      description: "نظام التعليم المصري له تاريخ يمتد لآلاف السنين منذ الأزهر الشريف"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      title: "مناهج شاملة",
      description: "المناهج المصرية تجمع بين العلوم الحديثة والتراث الثقافي العربي"
    },
    {
      icon: <Star className="w-6 h-6 text-purple-600" />,
      title: "معلمون مميزون",
      description: "المعلمون المصريون معروفون بخبرتهم وتفانيهم في التعليم"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-yellow-500 rounded-full mb-6 shadow-lg">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-yellow-600 bg-clip-text text-transparent mb-4">
            نظام إدارة الطلاب والمعلمين
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            منصة حديثة لإدارة الطلاب والمتابعة الأكاديمية في النظام التعليمي المصري
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm bg-white/90">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">تسجيل الدخول</h2>
              <p className="text-gray-600">ادخل إلى حسابك للبدء</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  placeholder="أدخل كلمة المرور"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-yellow-500 hover:from-blue-700 hover:to-yellow-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
              </button>
            </form>

            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-sm text-blue-800 text-center font-medium">
                💡 نصيحة: استخدم بريدك الإلكتروني وكلمة المرور للوصول إلى النظام
              </p>
            </div>
          </div>

          {/* Educational Facts */}
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">التعليم في مصر</h3>
              <p className="text-lg text-gray-600">
                تعرف على النظام التعليمي المصري العريق
              </p>
            </div>

            <div className="grid gap-6">
              {egyptianEducationFacts.map((fact, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 transform hover:scale-105 transition-all duration-200"
                >
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <div className="flex-shrink-0 bg-gray-50 rounded-lg p-3">
                      {fact.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{fact.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{fact.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl p-6 text-white shadow-lg">
              <div className="text-center">
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-8 border-t border-gray-200">
          <p className="text-gray-500">
            © 2025 نظام إدارة الطلاب والمعلمين - مصمم خصيصاً للنظام التعليمي المصري
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;