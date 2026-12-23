import { supabase } from '@/lib/customSupabaseClient';

// Les demandes RGPD sont des support_requests dont le type commence par "rgpd_".
// L'export et la suppression du compte sont en libre-service sur la même page : pas besoin de demande.
export const REQUEST_TYPES = {
  rgpd_access: 'Accéder à mes données',
  rgpd_rectification: 'Corriger mes données',
  rgpd_opposition: 'M\'opposer à un traitement',
  rgpd_limitation: 'Limiter un traitement',
  rgpd_deletion: 'Effacer certaines données',
  rgpd_other: 'Autre demande',
};

export const REQUEST_STATUS = {
  new: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  processing: { label: 'En cours', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  completed: { label: 'Traitée', color: 'bg-green-100 text-green-700 border-green-200' },
  rejected: { label: 'Refusée', color: 'bg-red-100 text-red-700 border-red-200' },
};

export const isOpen = (request) => request.status === 'new' || request.status === 'processing';

/** Date limite de réponse : un mois après la réception (art. 12.3 RGPD). */
export function responseDeadline(request) {
  const received = new Date(request.created_at);
  const deadline = new Date(received);
  deadline.setMonth(deadline.getMonth() + 1);
  // 31 janvier + 1 mois : on reste sur le dernier jour de février
  if (deadline.getDate() !== received.getDate()) deadline.setDate(0);
  return deadline;
}

export const PrivacyRequestService = {
  async create(user, { type, message }) {
    const meta = user.user_metadata ?? {};
    const { error } = await supabase.from('support_requests').insert({
      user_id: user.id,
      email: user.email,
      name: [meta.first_name, meta.last_name].filter(Boolean).join(' ') || meta.full_name || user.email,
      subject: `[RGPD] ${REQUEST_TYPES[type]}`,
      message: message.trim(),
      type,
      status: 'new',
    });
    if (error) throw error;
  },

  async listMine(userId) {
    const { data, error } = await supabase
      .from('support_requests')
      .select('id, type, status, message, created_at')
      .eq('user_id', userId)
      .like('type', 'rgpd_%')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  /** Administrateurs : toutes les demandes, les plus anciennes d'abord (échéance la plus proche). */
  async listAll() {
    const { data, error } = await supabase
      .from('support_requests')
      .select('id, user_id, name, email, type, status, message, created_at, updated_at')
      .like('type', 'rgpd_%')
      .order('created_at', { ascending: true })
      .limit(500);
    if (error) throw error;
    return data;
  },

  async updateStatus(id, status) {
    const { data, error } = await supabase.from('support_requests').update({ status }).eq('id', id).select('id');
    if (error) throw error;
    // Une modification refusée par les règles d'accès ne renvoie pas d'erreur, seulement zéro ligne.
    if (data.length === 0) throw new Error('Modification refusée');
  },
};
