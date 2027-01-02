import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, AlertCircle, Plus, Key, Building2, Briefcase, GraduationCap, ExternalLink, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import JobCard from '@/components/job-explorer/JobCard';
import PrepareInterviewButton from '@/components/Interview/PrepareInterviewButton';
import JobCardSkeleton from '@/components/job-explorer/JobCardSkeleton';
import CompanyCard from '@/components/job-explorer/CompanyCard';
import CompanySectorFilter, { SECTORS } from '@/components/job-explorer/CompanySectorFilter';
import EnhancedJobFilters from '@/components/job-explorer/EnhancedJobFilters';
import ResultsSummary from '@/components/job-explorer/ResultsSummary';
import Pagination from '@/components/job-explorer/Pagination';
import EmployerInfo from '@/components/job-explorer/EmployerInfo';
import EmployerLogo from '@/components/job-explorer/EmployerLogo';
import FeaturedEmployers from '@/components/job-explorer/FeaturedEmployers';
import useJobFilters from '@/hooks/useJobFilters';
import useCompanySearch from '@/hooks/useCompanySearch';
import useAlternanceSearch from '@/hooks/useAlternanceSearch';
import { useDebounce } from '@/hooks/useDebounce';

// La Bonne Boîte v2 requires a job/ROME criterion: "all sectors" sends every sector's ROME codes
const ALL_SECTOR_ROMES = SECTORS.map((s) => s.romes).filter(Boolean).join(',');

const JobExplorer = ({ onNavigate }) => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('offers');

  // Company-search-specific filters (La Bonne Boîte)
  const [sectorId, setSectorId] = useState('all');
  const selectedSector = SECTORS.find((s) => s.id === sectorId) ?? SECTORS[0];

  // Alternance sector filter (reuses the same SECTORS list)
  const [altSectorId, setAltSectorId] = useState('all');
  const selectedAltSector = SECTORS.find((s) => s.id === altSectorId) ?? SECTORS[0];

  const {
    filters, searchQuery, setSearchQuery, updateFilter, handleFilterChange,
    resetFilters, jobs, loading, error, fetchJobs,
    totalCount, totalPages, setPage,
  } = useJobFilters();

  const debouncedSearch = useDebounce(searchQuery, 500);

  // Company search — La Bonne Boîte (only active when companies tab is open)
  const {
    companies, loading: companiesLoading, error: companiesError,
    total: companiesTotal, page: companiesPage, totalPages: companiesTotalPages, goToPage,
  } = useCompanySearch({
    location: activeTab === 'companies' ? filters.location : null,
    // La Bonne Boîte v2 requires a job/ROME criterion: with "all sectors" we send every sector's ROME codes
    romeCodes: selectedSector.romes ?? ALL_SECTOR_ROMES,
    distance: filters.radius ?? 30,
    keywords: activeTab === 'companies' ? debouncedSearch : '',
  });

  // Alternance search — La Bonne Alternance (only active when alternance tab is open)
  const {
    jobs: altJobs, recruiters: altRecruiters,
    loading: altLoading, error: altError,
    total: altTotal, page: altPage, totalPages: altTotalPages, goToPage: altGoToPage,
  } = useAlternanceSearch({
    location: activeTab === 'alternance' ? filters.location : null,
    romeCodes: selectedAltSector.romes,
    distance: filters.radius ?? 30,
    keywords: activeTab === 'alternance' ? debouncedSearch : '',
  });

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeTab !== 'offers') return undefined;
    // Court délai : la recherche part quand la frappe s'arrête, pas à chaque lettre.
    const timer = setTimeout(() => {
      fetchJobs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);
    return () => clearTimeout(timer);
    // fetchJobs is a useCallback([filters]) — it changes whenever filters change,
    // which is exactly when we want to re-run the search.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchJobs, activeTab]);

  const isGeoActive = filters.location && filters.radius !== null;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 pb-24 md:pb-20">
      <h1 className="sr-only">Offres d’emploi</h1>

      {/* Sticky header: search + tabs */}
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 sticky top-14 md:top-16 lg:top-20 z-30">
        <div className="mx-auto px-4 pt-3 pb-2 max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-rose-500 transition-colors" />
              <Input
                placeholder="Métier, compétence"
                className="pl-11 h-12 rounded-2xl text-base bg-slate-100 dark:bg-slate-800 border-0 focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchJobs()}
              />
            </div>
            <Button
              className="h-12 w-12 md:w-auto md:px-6 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
              onClick={() => fetchJobs()}
              aria-label="Rechercher"
            >
              <Search className="h-5 w-5 md:hidden" />
              <span className="hidden md:inline">Rechercher</span>
            </Button>
          </div>

          <div className="snap-feed flex gap-2 overflow-x-auto -mx-4 px-4 mt-3">
            <TabButton
              active={activeTab === 'offers'}
              onClick={() => setActiveTab('offers')}
              icon={<Briefcase className="w-4 h-4" />}
              label="Offres"
              count={activeTab === 'offers' && totalCount > 0 ? totalCount : null}
              countColor="rose"
            />
            <TabButton
              active={activeTab === 'companies'}
              onClick={() => setActiveTab('companies')}
              icon={<TrendingUp className="w-4 h-4" />}
              label="Susceptibles de recruter"
              count={activeTab === 'companies' && companiesTotal > 0 ? companiesTotal : null}
              countColor="indigo"
            />
            <TabButton
              active={activeTab === 'alternance'}
              onClick={() => setActiveTab('alternance')}
              icon={<GraduationCap className="w-4 h-4" />}
              label="Alternance"
              count={activeTab === 'alternance' && altTotal > 0 ? altTotal : null}
              countColor="violet"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 py-4 md:py-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Sidebar: shared location/radius filters ── */}
          <EnhancedJobFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            resetFilters={resetFilters}
            onSearch={() => activeTab === 'offers' ? fetchJobs() : null}
          />

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">

            {/* ─── OFFERS TAB ─── */}
            {activeTab === 'offers' && (
              <>
                <PredictionPromo onOpen={() => setActiveTab('companies')} />
                <FeaturedEmployers location={filters.location} />
                {!loading && totalCount > 0 && (
                  <ResultsSummary
                    totalResults={totalCount}
                    filters={filters}
                  />
                )}
                {loading && jobs.length === 0 ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
                    {[1, 2, 3, 4].map((i) => <JobCardSkeleton key={i} />)}
                  </div>
                ) : error === 'credentials_missing' ? (
                  <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="Service en cours de configuration" color="amber">
                    Les offres sont fournies par <strong>France Travail</strong>. Configurez{' '}
                    <code className="bg-slate-100 px-1 rounded text-xs">FRANCE_TRAVAIL_CLIENT_ID</code> et{' '}
                    <code className="bg-slate-100 px-1 rounded text-xs">FRANCE_TRAVAIL_SECRET</code> dans les secrets Supabase.
                  </WarningCard>
                ) : error === 'auth_failed' || error === 'api_error_401' || error === 'api_error_403' ? (
                  <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="Identifiants invalides ou API non souscrite" color="amber">
                    Vérifiez vos identifiants et l'abonnement à l'<strong>API Offres d'emploi v2</strong> sur francetravail.io.
                  </WarningCard>
                ) : error ? (
                  <WarningCard icon={<AlertCircle className="h-8 w-8 text-red-400" />} title="Erreur" color="red">
                    {error}
                    <Button onClick={() => fetchJobs()} variant="outline" size="sm" className="mt-3 border-red-200 text-red-700">Réessayer</Button>
                  </WarningCard>
                ) : jobs.length > 0 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
                      {jobs.map((job) => (
                        <JobCard
                          key={job.id} job={job}
                          onViewOffer={() => onNavigate(`/job/${job.id}`, { job })}
                          onClick={() => onNavigate(`/job/${job.id}`, { job })}
                          onToggleSave={() => toast({ title: 'Fonctionnalité à venir', description: 'La sauvegarde sera bientôt disponible.' })}
                        />
                      ))}
                    </div>
                    <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={setPage} />
                  </div>
                ) : (
                  <EmptyOffers
                    isGeo={isGeoActive} radius={filters.radius}
                    onExpand={() => {
                      const cur = Number(filters.radius ?? 0);
                      updateFilter('radius', cur < 5 ? 10 : cur < 10 ? 25 : cur < 25 ? 50 : cur < 50 ? 100 : null);
                    }}
                    onReset={resetFilters}
                  />
                )}
              </>
            )}

            {/* ─── ALTERNANCE TAB (La Bonne Alternance) ─── */}
            {activeTab === 'alternance' && (
              <AlternanceTab
                location={filters.location}
                jobs={altJobs}
                recruiters={altRecruiters}
                loading={altLoading}
                error={altError}
                total={altTotal}
                page={altPage}
                totalPages={altTotalPages}
                onPageChange={altGoToPage}
                sectorId={altSectorId}
                onSectorChange={setAltSectorId}
              />
            )}

            {/* ─── COMPANIES TAB (La Bonne Boîte) ─── */}
            {activeTab === 'companies' && (
              <CompaniesTab
                location={filters.location}
                radius={filters.radius}
                companies={companies}
                loading={companiesLoading}
                error={companiesError}
                total={companiesTotal}
                page={companiesPage}
                totalPages={companiesTotalPages}
                onPageChange={goToPage}
                sectorId={sectorId}
                onSectorChange={setSectorId}
                onOpenAlternance={() => setActiveTab('alternance')}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Tab button ────────────────────────────────────────────────────────────────
const TAB_ACTIVE = {
  rose: 'bg-rose-600 text-white border-rose-600',
  indigo: 'bg-indigo-600 text-white border-indigo-600',
  violet: 'bg-violet-600 text-white border-violet-600',
};

const TabButton = ({ active, onClick, icon, label, count, countColor }) => (
  <button
    onClick={onClick}
    className={`shrink-0 flex items-center gap-2 h-11 px-4 rounded-full text-sm font-semibold border transition-colors whitespace-nowrap ${
      active
        ? TAB_ACTIVE[countColor]
        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
    }`}
  >
    {icon}
    {label}
    {count != null && (
      <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-white/25">
        {count.toLocaleString('fr-FR')}
      </span>
    )}
  </button>
);

// ── Entry point to predicted employers, shown above the published offers ──────
const PredictionPromo = ({ onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className="w-full text-left mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 hover:border-emerald-400 transition-colors"
  >
    <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
      <TrendingUp className="w-5 h-5" aria-hidden="true" />
    </span>
    <span className="flex-1 min-w-0">
      <span className="block font-bold text-emerald-950">Prenez de l'avance sur les annonces</span>
      <span className="block text-sm text-emerald-900 mt-0.5">
        Découvrez les entreprises susceptibles de recruter près de chez vous, même sans offre publiée.
      </span>
    </span>
    <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
  </button>
);

// ── What the prediction is, and is not ────────────────────────────────────────
const PredictionNote = ({ children }) => (
  <p className="text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4 leading-relaxed">
    {children}
  </p>
);

// ── Reusable warning card ─────────────────────────────────────────────────────
const WarningCard = ({ icon, title, color, children }) => (
  <div className={`text-center py-16 bg-white rounded-2xl border border-${color}-100 p-8 shadow-sm`}>
    <div className={`w-16 h-16 bg-${color}-50 rounded-full flex items-center justify-center mx-auto mb-4`}>{icon}</div>
    <h3 className="text-lg font-bold text-slate-900 mb-3">{title}</h3>
    <div className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">{children}</div>
  </div>
);

// ── Empty state for offers ────────────────────────────────────────────────────
const EmptyOffers = ({ isGeo, radius, onExpand, onReset }) => (
  <div className={`text-center py-24 rounded-2xl border border-dashed shadow-sm ${isGeo ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
    <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isGeo ? 'bg-red-100' : 'bg-slate-50'}`}>
      {isGeo ? <MapPin className="h-10 w-10 text-red-400" /> : <Search className="h-10 w-10 text-slate-300" />}
    </div>
    <h3 className={`text-xl font-bold mb-3 ${isGeo ? 'text-red-900' : 'text-slate-900'}`}>
      {isGeo ? 'Aucune offre dans ce secteur' : 'Aucune offre trouvée'}
    </h3>
    <p className={`${isGeo ? 'text-red-700' : 'text-slate-500'} mb-8 max-w-md mx-auto leading-relaxed`}>
      {isGeo ? (Number(radius) === 0 ? 'Aucune offre dans cette ville.' : `Aucune offre dans un rayon de ${radius} km.`) : "Modifiez vos filtres pour élargir la recherche."}
    </p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      {isGeo && (
        <Button onClick={onExpand} size="lg" className="bg-red-600 hover:bg-red-700 text-white gap-2">
          <Plus className="w-4 h-4" /> Élargir la recherche
        </Button>
      )}
      <Button onClick={onReset} size="lg" variant={isGeo ? 'outline' : 'default'}
        className={isGeo ? 'bg-white text-red-700 border-red-200 hover:bg-red-50' : 'bg-slate-900 hover:bg-slate-800 text-white'}>
        Réinitialiser les filtres
      </Button>
    </div>
  </div>
);

// ── La Bonne Boîte companies tab ──────────────────────────────────────────────
const CompaniesTab = ({
  location, companies, loading, error, total, page, totalPages, onPageChange,
  sectorId, onSectorChange, onOpenAlternance,
}) => {
  const FiltersBar = () => (
    <div className="flex flex-col sm:flex-row gap-3 mb-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
      <div className="flex-1">
        <CompanySectorFilter selectedSector={sectorId} onChange={onSectorChange} />
      </div>
      {/* La Bonne Boîte v2 has no contract filter: apprenticeships have their own tab */}
      <button
        type="button"
        onClick={onOpenAlternance}
        className="self-start sm:self-end h-11 px-4 rounded-full text-sm font-medium border border-violet-200 text-violet-700 hover:bg-violet-50 transition-colors inline-flex items-center gap-2 shrink-0"
      >
        <GraduationCap className="w-4 h-4" aria-hidden="true" /> Je cherche une alternance
      </button>
    </div>
  );

  if (!location) {
    return (
      <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-200 shadow-sm">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin className="h-10 w-10 text-indigo-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">Saisissez une localisation</h3>
        <p className="text-slate-500 max-w-sm mx-auto leading-relaxed text-sm">
          La Bonne Boîte identifie les entreprises susceptibles de recruter autour de vous,
          même sans offre publiée. Indiquez une ville dans le filtre à gauche.
        </p>
      </div>
    );
  }

  if (error === 'credentials_missing' || error === 'auth_failed') {
    return (
      <>
        <FiltersBar />
        <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="Identifiants France Travail requis" color="amber">
          La Bonne Boîte utilise les mêmes identifiants que l'API Offres d'emploi.
        </WarningCard>
      </>
    );
  }

  if (error === 'not_subscribed') {
    return (
      <>
        <FiltersBar />
        <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="API La Bonne Boîte non souscrite" color="amber">
          Abonnez votre application France Travail à l'<strong>API La Bonne Boîte v1</strong>.{' '}
          <a href="https://francetravail.io/produits-partages/catalogue/bonne-boite-v2/documentation#/"
            target="_blank" rel="noopener noreferrer" className="text-amber-600 underline">
            Voir le catalogue →
          </a>
        </WarningCard>
      </>
    );
  }

  if (error) {
    return (
      <>
        <FiltersBar />
        <WarningCard icon={<AlertCircle className="h-8 w-8 text-red-400" />} title="Erreur de chargement" color="red">
          {String(error)}
        </WarningCard>
      </>
    );
  }

  if (loading) {
    return (
      <>
        <FiltersBar />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 animate-pulse">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                  <div className="h-3 bg-slate-100 rounded w-1/2" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (companies.length === 0) {
    return (
      <>
        <FiltersBar />
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
          <Building2 className="h-10 w-10 text-slate-200 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Aucune entreprise trouvée</h3>
          <p className="text-slate-500 text-sm">Essayez un autre secteur ou élargissez le rayon dans les filtres.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <FiltersBar />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{total.toLocaleString('fr-FR')}</span> entreprises
          susceptibles de recruter autour de <span className="font-medium text-slate-700">{location.name}</span>
        </p>
        <span className="text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
          Source&nbsp;: La Bonne Boîte
        </span>
      </div>

      <PredictionNote>
        <strong>Contactez-les avant qu'elles ne publient une annonce.</strong> France Travail repère ces
        entreprises en analysant les recrutements passés. C'est une probabilité, pas une promesse d'embauche.
      </PredictionNote>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4 mb-6">
        {companies.map((company) => (
          <CompanyCard key={`${company.siret}-${company.name}`} company={company} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
      )}
    </>
  );
};

// ── La Bonne Alternance tab ───────────────────────────────────────────────────
const AlternanceTab = ({
  location, jobs, recruiters, loading, error, total, page, totalPages, onPageChange,
  sectorId, onSectorChange,
}) => {
  if (!location) {
    return (
      <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-200 shadow-sm">
        <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <GraduationCap className="h-10 w-10 text-violet-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">Saisissez une localisation</h3>
        <p className="text-slate-500 max-w-sm mx-auto leading-relaxed text-sm">
          Indiquez une ville dans le filtre à gauche pour découvrir les offres d'alternance
          et d'apprentissage à proximité.
        </p>
      </div>
    );
  }

  if (error === 'api_key_missing') {
    return (
      <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="Clé API La Bonne Alternance manquante" color="amber">
        Ajoutez le secret <code className="bg-slate-100 px-1 rounded text-xs">LBA_API_KEY</code> dans les secrets Supabase
        pour activer les offres d'alternance.
      </WarningCard>
    );
  }

  if (error === 'auth_failed') {
    return (
      <WarningCard icon={<Key className="h-8 w-8 text-amber-500" />} title="Clé API La Bonne Alternance invalide" color="amber">
        Vérifiez la valeur du secret <code className="bg-slate-100 px-1 rounded text-xs">LBA_API_KEY</code> dans Supabase.
      </WarningCard>
    );
  }

  if (error && !jobs.length) {
    return (
      <WarningCard icon={<AlertCircle className="h-8 w-8 text-red-400" />} title="Erreur de chargement" color="red">
        {String(error)}
      </WarningCard>
    );
  }

  return (
    <>
      {/* Sector filter */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 mb-5">
        <CompanySectorFilter selectedSector={sectorId} onChange={onSectorChange} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
          {[1, 2, 3, 4].map((i) => <JobCardSkeleton key={i} />)}
        </div>
      ) : jobs.length === 0 && recruiters.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
          <GraduationCap className="h-10 w-10 text-slate-200 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Aucune offre trouvée</h3>
          <p className="text-slate-500 text-sm">Essayez un autre secteur ou élargissez le rayon dans les filtres.</p>
        </div>
      ) : (
        <>
          {/* The predicted employers sit below the offers: say so up front */}
          {jobs.length > 0 && recruiters.length > 0 && (
            <button
              type="button"
              onClick={() => document.getElementById('alternance-recruiters')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full text-left mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 hover:border-emerald-400 transition-colors"
            >
              <TrendingUp className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className="flex-1 min-w-0 text-sm text-emerald-900">
                <strong>{recruiters.length} entreprise{recruiters.length > 1 ? 's' : ''} susceptible{recruiters.length > 1 ? 's' : ''} de recruter en alternance</strong>,
                même sans offre publiée
              </span>
              <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0 rotate-90" aria-hidden="true" />
            </button>
          )}

          {/* Job offers section */}
          {jobs.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-slate-500">
                  <span className="font-semibold text-slate-900">{total.toLocaleString('fr-FR')}</span> offre{total !== 1 ? 's' : ''}{' '}
                  autour de <span className="font-medium text-slate-700">{location.name}</span>
                </p>
                <span className="text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  Source&nbsp;: La Bonne Alternance
                </span>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4 mb-6">
                {jobs.map((job) => (
                  <AlternanceJobCard key={job.id} job={job} />
                ))}
              </div>

              {totalPages > 1 && (
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
              )}
            </div>
          )}

          {/* Recruiters section */}
          {recruiters.length > 0 && (
            <div id="alternance-recruiters" className="scroll-mt-48">
              <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                Entreprises susceptibles de recruter en alternance ({recruiters.length})
              </h3>
              <PredictionNote>
                <strong>Elles n'ont pas forcément publié d'annonce.</strong> La bonne alternance les repère grâce
                à des données publiques. C'est une probabilité, pas une promesse d'embauche.
              </PredictionNote>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
                {recruiters.map((rec) => (
                  <CompanyCard key={rec.id} company={rec} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

// ── Single alternance job card ─────────────────────────────────────────────────
const AlternanceJobCard = ({ job }) => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md hover:border-slate-300 transition-all duration-200">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center shrink-0 overflow-hidden">
        <EmployerLogo
          siret={job.company?.siret}
          name={job.company?.name}
          fallback={<GraduationCap className="w-5 h-5 text-violet-400" />}
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-900 text-sm leading-tight">{job.title}</h3>
        {job.company?.name && (
          <p className="text-xs text-slate-500 mt-0.5">{job.company.name}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-slate-500">
          {job.location?.city && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />{job.location.city}
            </span>
          )}
          {job.contractType && (
            <span className="px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full font-medium">
              {job.contractType}
            </span>
          )}
          {job.diplomaLevel && (
            <span className="text-slate-400">{job.diplomaLevel}</span>
          )}
        </div>
        {job.description && (
          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">{job.description}</p>
        )}
      </div>
    </div>
    <EmployerInfo siret={job.company?.siret} className="mt-3" />
    <div className="mt-3 flex flex-wrap justify-end gap-2">
      <PrepareInterviewButton
        offer={{ title: job.title, company: job.company?.name, description: job.description, level: 'stage' }}
        size="sm"
        variant="outline"
        className="text-xs h-11 px-4 border-violet-200 text-violet-700 hover:bg-violet-50 hover:text-violet-800"
      />
      {job.url && (
        <Button
          size="sm"
          variant="outline"
          className="text-xs h-11 px-4 border-slate-200 hover:bg-violet-50 hover:border-violet-200 hover:text-violet-700 gap-1.5 transition-colors"
          onClick={() => window.open(job.url, '_blank', 'noopener,noreferrer')}
        >
          Voir l'offre <ExternalLink className="w-3 h-3" />
        </Button>
      )}
    </div>
  </div>
);

export default JobExplorer;
