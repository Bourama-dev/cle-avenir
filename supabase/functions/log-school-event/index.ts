import { createClient } from '@supabase/supabase-js';
import { corsFor, getAuthedUser, json } from '../_shared/auth.ts';

// Journal d'un établissement. L'appelant doit être administrateur de la plateforme ou faire partie de
// l'équipe active de cet établissement. Les évènements de licence sont réservés à la plateforme.
const STAFF_EVENTS = ['school_updated'];
const ADMIN_EVENTS = [...STAFF_EVENTS, 'school_created', 'school_license_activated', 'school_license_expired'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const text = (v: unknown, max: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);
const count = (v: unknown) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 1_000_000 ? v : null);

Deno.serve(async (req) => {
  const cors = corsFor(req);
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors);

  try {
    const user = await getAuthedUser(req);
    if (!user) return json({ error: 'Non authentifié' }, 401, cors);

    const body = await req.json().catch(() => ({}));
    const { eventType, schoolId } = body ?? {};
    if (!ADMIN_EVENTS.includes(eventType)) return json({ error: 'Type d\'évènement invalide' }, 400, cors);
    if (typeof schoolId !== 'string' || !UUID.test(schoolId)) return json({ error: 'Établissement invalide' }, 400, cors);

    // Droits vérifiés avec le jeton de l'appelant, par les mêmes fonctions que les règles d'accès de la base.
    const url = Deno.env.get('SUPABASE_URL')!;
    const asCaller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: req.headers.get('Authorization')! } },
      auth: { persistSession: false },
    });
    const { data: isAdmin, error: adminError } = await asCaller.rpc('is_admin');
    if (adminError) throw adminError;
    if (isAdmin !== true) {
      const { data: isStaff, error: staffError } = await asCaller.rpc('is_establishment_admin', { target_establishment_id: schoolId });
      if (staffError) throw staffError;
      if (isStaff !== true || !STAFF_EVENTS.includes(eventType)) return json({ error: 'Accès refusé' }, 403, cors);
    }

    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await admin.from('event_log').insert({
      event_type: eventType,
      school_id: schoolId,
      actor_user_id: user.id,
      metadata: {
        school_name: text(body.schoolName, 200),
        seats: count(body.seats),
        duration_days: count(body.durationDays),
        license_type: text(body.licenseType, 50),
        timestamp: new Date().toISOString(),
      },
    }).select('id').single();
    if (error) throw error;
    return json({ success: true, eventId: data.id }, 200, cors);
  } catch (err) {
    console.error('[log-school-event]', err);
    return json({ error: 'Enregistrement impossible' }, 500, cors);
  }
});
