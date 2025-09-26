import React, { useState } from 'react';
import { useData, Student } from '../contexts/DataContext';
import { CheckCircle, Trash2, CreditCard as Edit3, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface StudentTableProps {
  students: Student[];
}

const StudentTable: React.FC<StudentTableProps> = ({ students }) => {
  const { markAsPaid, deleteStudent, updateStudent } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingSalary, setEditingSalary] = useState<string>('');

  const handleMarkAsPaid = async (id: string, studentName: string) => {
    if (confirm(`هل أنت متأكد من تسجيل دفعة الطالب ${studentName}؟`)) {
      await markAsPaid(id);
    }
  };

  const handleDelete = async (id: string, studentName: string) => {
    if (confirm(`هل أنت متأكد من حذف الطالب ${studentName}؟`)) {
      await deleteStudent(id);
    }
  };

  const handleEditSalary = (id: string, currentSalary: number) => {
    setEditingId(id);
    setEditingSalary(currentSalary.toString());
  };

  const handleSaveSalary = async (id: string) => {
    const newSalary = parseFloat(editingSalary);
    if (isNaN(newSalary) || newSalary < 0) {
      toast.error('يرجى إدخال راتب صحيح');
      return;
    }

    await updateStudent(id, { salary: newSalary });
    setEditingId(null);
    setEditingSalary('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingSalary('');
  };

  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📚</div>
        <p className="text-xl text-gray-500 mb-2">لا توجد طلاب</p>
        <p className="text-gray-400">ابدأ بإضافة طالب جديد</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
            <th className="text-right py-4 px-6 font-bold text-gray-700">الطالب</th>
            <th className="text-right py-4 px-6 font-bold text-gray-700">الصف</th>
            <th className="text-right py-4 px-6 font-bold text-gray-700">المادة</th>
            <th className="text-right py-4 px-6 font-bold text-gray-700">الراتب</th>
            <th className="text-right py-4 px-6 font-bold text-gray-700">الحالة</th>
            <th className="text-right py-4 px-6 font-bold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr 
              key={student.id} 
              className={`border-t hover:bg-gray-50 transition-colors duration-200 ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
              }`}
            >
              <td className="py-4 px-6">
                <div className="font-semibold text-gray-800">{student.name}</div>
              </td>
              <td className="py-4 px-6 text-gray-600">{student.grade}</td>
              <td className="py-4 px-6 text-gray-600">{student.subject}</td>
              <td className="py-4 px-6">
                {editingId === student.id ? (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <input
                      type="number"
                      value={editingSalary}
                      onChange={(e) => setEditingSalary(e.target.value)}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      step="0.01"
                      min="0"
                    />
                    <button
                      onClick={() => handleSaveSalary(student.id)}
                      className="text-green-600 hover:text-green-700 p-1"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className="font-semibold">{student.salary.toFixed(0)} جنيه</span>
                    {student.payment_status === 'pending' && (
                      <button
                        onClick={() => handleEditSalary(student.id, student.salary)}
                        className="text-blue-600 hover:text-blue-700 p-1"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </td>
              <td className="py-4 px-6">
                <span className={`
                  inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                  ${student.payment_status === 'paid' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                  }
                `}>
                  {student.payment_status === 'paid' ? 'مدفوع' : 'معلق'}
                </span>
                {student.payment_status === 'paid' && student.last_payment_date && (
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(student.last_payment_date).toLocaleDateString('ar-EG')}
                  </p>
                )}
              </td>
              <td className="py-4 px-6">
                <div className="flex space-x-2 space-x-reverse">
                  {student.payment_status === 'pending' && (
                    <button
                      onClick={() => handleMarkAsPaid(student.id, student.name)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-1 space-x-reverse"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>تم الدفع</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(student.id, student.name)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-1 space-x-reverse"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>حذف</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;