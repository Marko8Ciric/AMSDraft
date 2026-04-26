-- Seed data for testing
-- Run after schema.sql

-- Sample courses
INSERT INTO public.courses (code, title, department, faculty) VALUES
  ('MATH 100', 'Differential Calculus with Applications to Physical Sciences and Engineering', 'Mathematics', 'Science'),
  ('MATH 101', 'Integral Calculus with Applications to Physical Sciences and Engineering', 'Mathematics', 'Science'),
  ('CPSC 110', 'Computation, Programs, and Programming', 'Computer Science', 'Science'),
  ('CPSC 210', 'Software Construction', 'Computer Science', 'Science'),
  ('PHYS 101', 'Energy and Waves', 'Physics & Astronomy', 'Science'),
  ('CHEM 121', 'Structural Chemistry', 'Chemistry', 'Science'),
  ('ECON 101', 'Principles of Microeconomics', 'Economics', 'Arts'),
  ('PSYC 101', 'Introduction to Biological and Cognitive Psychology', 'Psychology', 'Arts'),
  ('BIOL 121', 'Genetics, Evolution, and Ecology', 'Biology', 'Science'),
  ('ENGL 110', 'Approaches to Literature and Culture', 'English', 'Arts');

-- Note: Exam seed data requires:
-- 1. An admin user to be created first (uploaded_by field)
-- 2. Files to be uploaded to Supabase Storage
--
-- Example after creating admin user and uploading files:
-- INSERT INTO public.exams (course_id, year, term, exam_type, instructor, file_url, has_solutions, uploaded_by)
-- VALUES (
--   (SELECT id FROM public.courses WHERE code = 'MATH 100'),
--   2023,
--   'W2',
--   'final',
--   'Dr. Smith',
--   'https://your-project.supabase.co/storage/v1/object/public/exams/math100-2023w2-final.pdf',
--   false,
--   'your-admin-user-uuid'
-- );
