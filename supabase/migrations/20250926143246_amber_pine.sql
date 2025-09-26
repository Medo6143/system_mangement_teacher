/*
  # إنشاء جدول الأرشيف

  1. الجداول الجديدة
    - `archives`
      - `id` (uuid, primary key)
      - `month` (text, اسم الشهر)
      - `year` (integer, السنة)
      - `students` (jsonb, بيانات الطلاب)
      - `total_paid` (numeric, إجمالي المدفوع)
      - `total_due` (numeric, إجمالي المستحق)
      - `teacher_id` (uuid, معرف المعلم)
      - `created_at` (timestamptz)

  2. الأمان
    - تفعيل RLS على جدول `archives`
    - إضافة سياسات للمعلمين المصرح لهم
*/

CREATE TABLE IF NOT EXISTS archives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  year integer NOT NULL,
  students jsonb NOT NULL DEFAULT '[]'::jsonb,
  total_paid numeric NOT NULL DEFAULT 0,
  total_due numeric NOT NULL DEFAULT 0,
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT NOW()
);

-- تفعيل Row Level Security
ALTER TABLE archives ENABLE ROW LEVEL SECURITY;

-- سياسة للمعلمين لقراءة أرشيفهم فقط
CREATE POLICY "Teachers can read own archives"
  ON archives
  FOR SELECT
  TO authenticated
  USING (auth.uid() = teacher_id);

-- سياسة للمعلمين لإضافة أرشيف جديد
CREATE POLICY "Teachers can insert own archives"
  ON archives
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = teacher_id);

-- سياسة للمعلمين لحذف أرشيفهم
CREATE POLICY "Teachers can delete own archives"
  ON archives
  FOR DELETE
  TO authenticated
  USING (auth.uid() = teacher_id);

-- إنشاء فهرس لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_archives_teacher_id ON archives(teacher_id);
CREATE INDEX IF NOT EXISTS idx_archives_year_month ON archives(year, month);