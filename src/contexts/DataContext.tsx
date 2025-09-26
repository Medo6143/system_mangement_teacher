import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';
import ConfirmationModal from '../components/ConfirmationModal';

export interface Student {
  id: string;
  name: string;
  grade: string;
  subject: string;
  salary: number;
  payment_status: 'pending' | 'paid';
  created_at: string;
  updated_at: string;
  teacher_id: string;
  month: number;
  year: number;
  last_payment_date?: string;
}

export interface ArchivedData {
  id: string;
  month: string;
  year: number;
  students: Student[];
  total_paid: number;
  total_due: number;
  created_at: string;
  teacher_id: string;
}

interface DataContextType {
  students: Student[];
  loading: boolean;
  addStudent: (student: Omit<Student, 'id' | 'created_at' | 'updated_at' | 'teacher_id'>) => Promise<void>;
  updateStudent: (id: string, updates: Partial<Student>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  markAsPaid: (id: string) => Promise<void>;
  archiveMonth: () => Promise<void>;
  archivedData: ArchivedData[];
  refreshData: () => Promise<void>;
  totalSalary: number;
  totalPaid: number;
  currentMonth: string;
  currentYear: number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [archivedData, setArchivedData] = useState<ArchivedData[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [confirmAction, setConfirmAction] = useState<() => void>(() => {});

  const currentMonth = new Date().toLocaleDateString('ar-EG', { 
    month: 'long', 
    year: 'numeric' 
  });
  const currentYear = new Date().getFullYear();

  const totalSalary = students
    .filter(s => s.payment_status === 'pending')
    .reduce((sum, s) => sum + s.salary, 0);
  
  const totalPaid = students
    .filter(s => s.payment_status === 'paid')
    .reduce((sum, s) => sum + s.salary, 0);

  useEffect(() => {
    if (user) {
      refreshData();
    }
  }, [user]);

  const refreshData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Fetch students
      const { data: studentsData, error: studentsError } = await supabase
        .from('students')
        .select('*')
        .eq('teacher_id', user.id)
        .order('created_at', { ascending: false });

      if (studentsError) throw studentsError;
      setStudents(studentsData || []);

      // Fetch archived data
      const { data: archivesData, error: archivesError } = await supabase
        .from('archives')
        .select('*')
        .eq('teacher_id', user.id)
        .order('created_at', { ascending: false });

      if (archivesError) throw archivesError;
      setArchivedData(archivesData || []);

    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (studentData: Omit<Student, 'id' | 'created_at' | 'updated_at' | 'teacher_id'>) => {
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('students')
        .insert([{
          ...studentData,
          teacher_id: user.id,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
        }]);

      if (error) throw error;
      
      await refreshData();
      toast.success('تم إضافة الطالب بنجاح');
    } catch (error) {
      console.error('Error adding student:', error);
      toast.error('فشل إضافة الطالب');
    } finally {
      setLoading(false);
    }
  };

  const updateStudent = async (id: string, updates: Partial<Student>) => {
    try {
      const { error } = await supabase
        .from('students')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      await refreshData();
      toast.success('تم تحديث بيانات الطالب');
    } catch (error) {
      console.error('Error updating student:', error);
      toast.error('فشل تحديث بيانات الطالب');
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await refreshData();
      toast.success('تم حذف الطالب');
    } catch (error) {
      console.error('Error deleting student:', error);
      toast.error('فشل حذف الطالب');
    }
  };

  const openModal = (message: string, action: () => void) => {
    setModalMessage(message);
    setConfirmAction(() => action);
    setModalOpen(true);
  };

  const handleConfirm = () => {
    confirmAction();
    setModalOpen(false);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  const markAsPaid = async (id: string) => {
    openModal('هل أنت متأكد أنك تريد تسجيل هذه الدفعة كمدفوعة؟', async () => {
      try {
        const { error } = await supabase
          .from('students')
          .update({
            payment_status: 'paid',
            last_payment_date: new Date().toISOString(),
          })
          .eq('id', id);

        if (error) {
          console.error('Error updating student payment status:', error);
          throw error;
        }

        await refreshData();
        console.log('markAsPaid completed successfully');
      } catch (error) {
        console.error('Error in markAsPaid:', error);
      }
    });
  };

  const archiveMonth = async () => {
    openModal('Are you sure you want to archive this month?', async () => {
      if (!user || students.length === 0) return;

      try {
        // Create archive record
        const { error: archiveError } = await supabase
          .from('archives')
          .insert([{
            month: currentMonth,
            year: currentYear,
            students,
            total_paid: totalPaid,
            total_due: totalSalary,
            teacher_id: user.id,
          }]);

        if (archiveError) throw archiveError;

        // Reset students to pending for new month
        const { error: updateError } = await supabase
          .from('students')
          .update({
            payment_status: 'pending',
            last_payment_date: null,
            month: new Date().getMonth() + 1,
            year: new Date().getFullYear(),
          })
          .eq('teacher_id', user.id);

        if (updateError) throw updateError;

        await refreshData();
        toast.success('تم أرشفة الشهر بنجاح');
      } catch (error) {
        console.error('Error archiving month:', error);
        toast.error('فشل أرشفة البيانات');
      }
    });
  };

  return (
    <DataContext.Provider value={{
      students,
      loading,
      addStudent,
      updateStudent,
      deleteStudent,
      markAsPaid,
      archiveMonth,
      archivedData,
      refreshData,
      totalSalary,
      totalPaid,
      currentMonth,
      currentYear,
    }}>
      {children}
      <ConfirmationModal
        open={isModalOpen}
        handleClose={handleClose}
        handleConfirm={handleConfirm}
        message={modalMessage}
      />
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};