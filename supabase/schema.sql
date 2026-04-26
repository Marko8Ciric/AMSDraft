-- AMS Exam Database Schema
-- Run this in your Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE user_role AS ENUM ('admin', 'student');
CREATE TYPE exam_type AS ENUM ('midterm', 'final', 'quiz', 'practice');
CREATE TYPE term AS ENUM ('W1', 'W2', 'S1', 'S2');

CREATE TABLE public.courses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  faculty TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE public.exams (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 1900 AND year <= 2100),
  term term NOT NULL,
  exam_type exam_type NOT NULL,
  instructor TEXT,
  file_url TEXT NOT NULL,
  answer_key_url TEXT,
  has_solutions BOOLEAN DEFAULT FALSE NOT NULL,
  uploaded_by TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL
);

CREATE TABLE public.download_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  exam_id UUID REFERENCES public.exams(id) ON DELETE CASCADE NOT NULL,
  user_email TEXT NOT NULL,
  downloaded_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_exams_course ON public.exams(course_id);
CREATE INDEX idx_exams_year ON public.exams(year);
CREATE INDEX idx_exams_term ON public.exams(term);
CREATE INDEX idx_exams_type ON public.exams(exam_type);
CREATE INDEX idx_exams_active ON public.exams(is_active);
CREATE INDEX idx_courses_code ON public.courses(code);
CREATE INDEX idx_download_logs_exam ON public.download_logs(exam_id);
CREATE INDEX idx_download_logs_user_email ON public.download_logs(user_email);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.download_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view courses"
  ON public.courses FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can add courses"
  ON public.courses FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public can update courses"
  ON public.courses FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete courses"
  ON public.courses FOR DELETE
  TO public
  USING (true);

CREATE POLICY "Public can view active exams"
  ON public.exams FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Public can add exams"
  ON public.exams FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public can update exams"
  ON public.exams FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can view download logs"
  ON public.download_logs FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can insert download logs"
  ON public.download_logs FOR INSERT
  TO public
  WITH CHECK (true);
