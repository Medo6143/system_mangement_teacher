import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Plus, User, BookOpen, Hash, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const AddStudentForm: React.FC = () => {
  const { addStudent } = useData();
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    subject: '',
    salary: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.grade || !formData.subject || !formData.salary) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    const salary = parseFloat(formData.salary);
    if (isNaN(salary) || salary <= 0) {
      toast.error('يرجى إدخال راتب صحيح');
      return;
    }

    setIsSubmitting(true);
    try {
      await addStudent({
        name: formData.name,
        grade: formData.grade,
        subject: formData.subject,
        salary,
        payment_status: 'pending',
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      });

      setFormData({ name: '', grade: '', subject: '', salary: '' });
      toast.success('تم إضافة الطالب بنجاح');
    } catch (error) {
      console.error('Error adding student:', error);
      toast.error('فشل في إضافة الطالب');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Plus className="w-6 h-6 ml-2 text-blue-600" />
        إضافة طالب جديد
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <User className="w-4 h-4 inline ml-1" />
            اسم الطالب
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="اسم الطالب"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <Hash className="w-4 h-4 inline ml-1" />
            الصف
          </label>
          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="الصف الدراسي"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <BookOpen className="w-4 h-4 inline ml-1" />
            المادة
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="المادة الدراسية"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <DollarSign className="w-4 h-4 inline ml-1" />
            الراتب (جنيه)
          </label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            step="0.01"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            disabled={isSubmitting}
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-yellow-500 hover:from-blue-700 hover:to-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? 'جاري الإضافة...' : 'إضافة طالب'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStudentForm;