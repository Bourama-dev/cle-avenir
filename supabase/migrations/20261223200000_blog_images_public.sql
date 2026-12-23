-- Les couvertures du blog doivent pouvoir s'afficher pour les visiteurs.
-- Les droits d'envoi, de modification et de suppression ne changent pas.
UPDATE storage.buckets SET public = true WHERE id = 'blog-images';
