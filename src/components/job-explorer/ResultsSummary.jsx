import React from 'react';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

const ResultsSummary = ({ totalResults, filters }) => {
  if (totalResults === 0) return null;
  const { location, radius } = filters;

  return (
    <div className="bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] border-l-4 border-sky-500 rounded-lg p-4 mb-6 shadow-sm flex flex-wrap items-center gap-2">
      <Badge className="bg-[#ec4899] hover:bg-[#ec4899]/90 text-white border-0 px-3 py-1 text-sm font-bold shadow-sm">
        {totalResults.toLocaleString('fr-FR')}
      </Badge>
      <span className="font-semibold text-slate-800">
        {totalResults > 1 ? 'offres trouvées' : 'offre trouvée'}
      </span>
      {location?.name && (
        <span className="font-medium text-slate-700 inline-flex flex-wrap items-center gap-1">
          {radius === null ? 'autour de' : radius === 0 ? 'à' : <>à moins de <strong className="text-slate-900">{radius} km</strong> de</>}
          <span className="font-bold text-[#0f172a] inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />{location.name}
          </span>
        </span>
      )}
    </div>
  );
};

export default ResultsSummary;
