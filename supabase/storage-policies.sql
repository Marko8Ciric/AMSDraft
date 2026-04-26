-- Storage policies for the 'exams' bucket
-- Use a public bucket for the simplest no-verification setup.

CREATE POLICY "Public can read exam files"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'exams');

CREATE POLICY "Public can upload exam files"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'exams');

CREATE POLICY "Public can update exam files"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'exams')
WITH CHECK (bucket_id = 'exams');

CREATE POLICY "Public can delete exam files"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'exams');
