import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import {
  PrivacyRequestService, REQUEST_STATUS, REQUEST_TYPES, isOpen, responseDeadline,
} from '@/services/privacyRequestService';

const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR');
const isLate = (r) => isOpen(r) && responseDeadline(r) < new Date();

const AdminDataRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filterStatus, setFilterStatus] = useState('open');
  const [updating, setUpdating] = useState(null);
  const { toast } = useToast();

  const fetchRequests = useCallback(async () => {
    try {
      setRequests(await PrivacyRequestService.listAll());
      setError(false);
    } catch (err) {
      console.error('[AdminDataRequests]', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try {
      await PrivacyRequestService.updateStatus(id, status);
      toast({ title: 'Statut mis à jour', className: 'bg-green-50 border-green-200' });
      await fetchRequests();
    } catch (err) {
      console.error('[AdminDataRequests]', err);
      toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de mettre à jour le statut.' });
    } finally {
      setUpdating(null);
    }
  };

  const openCount = requests.filter(isOpen).length;
  const lateCount = requests.filter(isLate).length;
  const visible = requests.filter((r) => (
    filterStatus === 'all' || (filterStatus === 'open' ? isOpen(r) : r.status === filterStatus)
  ));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Demandes RGPD</h2>
          {openCount > 0 && (
            <p className={`text-sm mt-1 flex items-center gap-1 ${lateCount > 0 ? 'text-red-600' : 'text-orange-600'}`}>
              <AlertTriangle className="w-4 h-4" />
              {openCount} demande(s) à traiter{lateCount > 0 && `, dont ${lateCount} en retard`}
            </p>
          )}
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]" aria-label="Filtrer par statut"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="open">À traiter</SelectItem>
            <SelectItem value="all">Toutes</SelectItem>
            {Object.entries(REQUEST_STATUS).map(([value, { label }]) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Demandes de droits des personnes ({visible.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-8"><Loader2 className="animate-spin text-slate-400" /></div>
          ) : error ? (
            <div className="text-center py-12 text-red-600 space-y-3">
              <p>Les demandes n'ont pas pu être chargées.</p>
              <Button variant="outline" onClick={fetchRequests}>Réessayer</Button>
            </div>
          ) : visible.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>{filterStatus === 'open' ? 'Aucune demande à traiter.' : 'Aucune demande.'}</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visible.map((r) => {
                const status = REQUEST_STATUS[r.status] ?? REQUEST_STATUS.new;
                return (
                  <li key={r.id} className="py-4 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={`text-xs ${status.color}`}>{status.label}</Badge>
                      <span className="font-semibold text-slate-900">{REQUEST_TYPES[r.type] ?? r.type}</span>
                      <span className={`text-xs ${isLate(r) ? 'text-red-600 font-semibold' : 'text-slate-500'}`}>
                        reçue le {formatDate(r.created_at)}
                        {isOpen(r) && `, à traiter avant le ${formatDate(responseDeadline(r))}`}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 break-words">{r.name} · {r.email}</p>
                    <p className="text-sm text-slate-800 whitespace-pre-wrap break-words">{r.message}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button size="sm" variant="outline" asChild>
                        <a href={`mailto:${encodeURIComponent(r.email)}?subject=${encodeURIComponent('Votre demande concernant vos données CléAvenir')}`}>Répondre</a>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link to={`/admin/gdpr-ops?email=${encodeURIComponent(r.email)}`}>Voir le compte</Link>
                      </Button>
                      {r.status === 'new' && (
                        <Button size="sm" disabled={updating === r.id} onClick={() => updateStatus(r.id, 'processing')}>Prendre en charge</Button>
                      )}
                      {r.status === 'processing' && (
                        <Button size="sm" disabled={updating === r.id} onClick={() => updateStatus(r.id, 'completed')}>Marquer traitée</Button>
                      )}
                      {isOpen(r) && (
                        <Button size="sm" variant="ghost" className="text-red-600" disabled={updating === r.id} onClick={() => updateStatus(r.id, 'rejected')}>Refuser</Button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDataRequests;
