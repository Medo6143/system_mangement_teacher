/*
  # إنشاء جدول الطلاب

  1. الجداول الجديدة
    - `students`
      - `id` (uuid, primary key)
      - `name` (text, اسم الطالب)
      - `grade` (text, الصف الدراسي)
      - `subject` (text, المادة)
      - `salary` (numeric, الراتب)
      - `payment_status` (text, حالة الدفع)
      - `teacher_id` (uuid, معرف المعلم)
      - `month` (integer, الشهر)
      - `year` (integer, السنة)
      - `last_payment_date` (timestamptz, تاريخ آخر دفعة)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. الأمان
    - تفعيل RLS على جدول `students`
    - إضافة سياسات للمعلمين المصرح لهم
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  grade text NOT NULL,
  subject text NOT NULL,
  salary numeric NOT NULL DEFAULT 0,
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid')),
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month integer NOT NULL DEFAULT EXTRACT(MONTH FROM NOW()),
  year integer NOT NULL DEFAULT EXTRACT(YEAR FROM NOW()),
  last_payment_date timestamptz,
  created_at timestamptz DEFAULT NOW(),
  updated_at timestamptz DEFAULT NOW()
);

-- تفعيل Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- سياسة للمعلمين لقراءة طلابهم فقط
CREATE POLICY "Teachers can read own students"
  ON students
  FOR SELECT
  TO authenticated
  USING (auth.uid() = teacher_id);

-- سياسة للمعلمين لإضافة طلاب جدد
CREATE POLICY "Teachers can insert own students"
  ON students
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = teacher_id);

-- سياسة للمعلمين لتحديث طلابهم
CREATE POLICY "Teachers can update own students"
  ON students
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = teacher_id)
  WITH CHECK (auth.uid() = teacher_id);

-- سياسة للمعلمين لحذف طلابهم
CREATE POLICY "Teachers can delete own students"
  ON students
  FOR DELETE
  TO authenticated
  USING (auth.uid() = teacher_id);

-- إنشاء فهرس لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_students_teacher_id ON students(teacher_id);
CREATE INDEX IF NOT EXISTS idx_students_payment_status ON students(payment_status);
CREATE INDEX IF NOT EXISTS idx_students_month_year ON students(month, year);