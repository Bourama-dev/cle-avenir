-- Audit 4 : le bucket blog-images laissait tout utilisateur connecté envoyer, modifier et supprimer des images.
-- Désormais seuls les administrateurs écrivent ; la lecture existante est conservée.
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND policyname LIKE '%bjsgsj%'
      AND (cmd IN ('INSERT', 'UPDATE', 'DELETE') OR policyname LIKE '%bjsgsj_1')
  LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', r.policyname);
  END LOOP;
END $$;

CREATE POLICY "blog-images insert (admin)" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'blog-images' AND public.is_admin());

CREATE POLICY "blog-images update (admin)" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'blog-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'blog-images' AND public.is_admin());

CREATE POLICY "blog-images delete (admin)" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'blog-images' AND public.is_admin());
