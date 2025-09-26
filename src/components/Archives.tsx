import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Archive, Calendar, Users, DollarSign, Eye } from 'lucide-react';

const Archives: React.FC = () => {
  const { archivedData } = useData();
  const [selectedArchive, setSelectedArchive] = useState<any>(null);

  const viewArchiveDetails = (archive: any) => {
    setSelectedArchive(archive);
  };

  const closeModal = () => {
    setSelectedArchive(null);
  };

  if (archivedData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 shadow-lg text-center">
        <div className="text-gray-400 text-8xl mb-6">
          <Archive className="w-32 h-32 mx-auto" />
        </div>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">لا توجد أرشيفات</h3>
        <p className="text-gray-500 text-lg">
          لم يتم أرشفة أي بيانات بعد. قم بأرشفة الشهر الحالي من قسم التحليلات.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h2 className="text-3xl font-bold mb-2">أرشيف البيانات</h2>
        <p className="text-lg opacity-90">
          عرض جميع الأشهر المؤرشفة وبياناتها التفصيلية
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {archivedData.map((archive) => {
          const paidStudents = archive.students?.filter(s => s.payment_status === 'paid') || [];
          const pendingStudents = archive.students?.filter(s => s.payment_status === 'pending') || [];
          const totalStudents = archive.students?.length || 0;

          return (
            <div
              key={archive.id}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {archive.month} {archive.year}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 ml-1" />
                    <span>{new Date(archive.created_at).toLocaleDateString('ar-EG')}</span>
                  </div>
                </div>
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Archive className="w-5 h-5 text-purple-600" />
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 ml-2" />
                    <span className="text-sm">إجمالي الطلاب</span>
                  </div>
                  <span className="font-semibold text-gray-800">{totalStudents}</span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="w-4 h-4 ml-2" />
                    <span className="text-sm">إجمالي المدفوعات</span>
                  </div>
                  <span className="font-semibold text-green-600">{archive.total_paid?.toFixed(0) || '0'} جنيه</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">المعلقة</span>
                  <span className="font-semibold text-yellow-600">{archive.total_due?.toFixed(0) || '0'} جنيه</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <div className="text-sm text-green-700 font-medium">مدفوع</div>
                  <div className="text-lg font-bold text-green-800">{paidStudents.length}</div>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg text-center">
                  <div className="text-sm text-yellow-700 font-medium">معلق</div>
                  <div className="text-lg font-bold text-yellow-800">{pendingStudents.length}</div>
                </div>
              </div>

              <button
                onClick={() => viewArchiveDetails(archive)}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 space-x-reverse"
              >
                <Eye className="w-4 h-4" />
                <span>عرض التفاصيل</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Archive Details Modal */}
      {selectedArchive && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">
                  تفاصيل الأرشيف - {selectedArchive.month} {selectedArchive.year}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors duration-200"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <p className="text-sm text-blue-700 font-medium">إجمالي الطلاب</p>
                  <p className="text-3xl font-bold text-blue-800">{selectedArchive.students?.length || 0}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <p className="text-sm text-green-700 font-medium">إجمالي المدفوعات</p>
                  <p className="text-3xl font-bold text-green-800">{selectedArchive.total_paid?.toFixed(0) || '0'} جنيه</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl text-center">
                  <p className="text-sm text-yellow-700 font-medium">إجمالي المعلقة</p>
                  <p className="text-3xl font-bold text-yellow-800">{selectedArchive.total_due?.toFixed(0) || '0'} جنيه</p>
                </div>
              </div>

              {/* Students Lists */}
              {selectedArchive.students && selectedArchive.students.length > 0 && (
                <div className="space-y-6">
                  {/* Paid Students */}
                  <div>
                    <h4 className="text-lg font-bold text-green-700 mb-3 flex items-center">
                      <span className="bg-green-100 p-2 rounded-lg ml-2">
                        <Users className="w-4 h-4" />
                      </span>
                      الطلاب المدفوعون ({selectedArchive.students.filter(s => s.payment_status === 'paid').length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {selectedArchive.students
                        .filter(s => s.payment_status === 'paid')
                        .map((student, index) => (
                          <div key={index} className="bg-green-50 p-3 rounded-lg border border-green-200">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-medium text-green-800">{student.name}</p>
                                <p className="text-sm text-green-600">{student.grade} - {student.subject}</p>
                              </div>
                              <span className="font-bold text-green-700">{student.salary?.toFixed(0)} جنيه</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Pending Students */}
                  <div>
                    <h4 className="text-lg font-bold text-yellow-700 mb-3 flex items-center">
                      <span className="bg-yellow-100 p-2 rounded-lg ml-2">
                        <Users className="w-4 h-4" />
                      </span>
                      الطلاب المعلقة دفعاتهم ({selectedArchive.students.filter(s => s.payment_status === 'pending').length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {selectedArchive.students
                        .filter(s => s.payment_status === 'pending')
                        .map((student, index) => (
                          <div key={index} className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-medium text-yellow-800">{student.name}</p>
                                <p className="text-sm text-yellow-600">{student.grade} - {student.subject}</p>
                              </div>
                              <span className="font-bold text-yellow-700">{student.salary?.toFixed(0)} جنيه</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={closeModal}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Archives;