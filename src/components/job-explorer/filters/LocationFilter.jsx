import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Loader2, Check, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/utils';
import { searchCommunes } from '@/services/geoService';

const normalize = (v) => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-'\s]+/g, ' ').trim().toLowerCase();

const LocationFilter = ({ value, onLocationChange }) => {
  const [inputValue, setInputValue] = useState(value?.name || '');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const debouncedInput = useDebounce(inputValue, 350);
  const wrapperRef = useRef(null);

  // Sync input when external value changes (e.g. reset filters)
  useEffect(() => {
    if (!value) {
      setInputValue('');
    } else if (value.name && value.name !== inputValue) {
      setInputValue(value.name);
    }
  // intentionally omit inputValue — we only want to react to value prop changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (!debouncedInput || debouncedInput.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }
    // Don't re-fetch if the current value already matches the input
    if (value?.name === debouncedInput) return;
    // The field was cleared or edited since the debounce started
    if (debouncedInput !== inputValue) return;

    let cancelled = false;
    setLoading(true);
    setFetchError(false);

    searchCommunes(debouncedInput)
      .then((data) => {
        if (!cancelled) {
          setSuggestions(data);
          setIsOpen(data.length > 0);
          setNotFound(data.length === 0);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSuggestions([]);
          setFetchError(true);
          setIsOpen(false);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedInput, value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (commune) => {
    onLocationChange({ ...commune });
    setInputValue(commune.name);
    setIsOpen(false);
    setSuggestions([]);
    setFetchError(false);
    setNotFound(false);
  };

  const handleInputChange = (e) => {
    const v = e.target.value;
    setInputValue(v);
    setFetchError(false);
    setNotFound(false);
    if (v === '') onLocationChange(null);
  };

  // Une ville tapée sans cliquer sur une suggestion doit aussi filtrer (touche Entrée ou sortie du champ).
  const applyTypedCity = async (acceptBestMatch) => {
    const typed = inputValue.trim();
    if (typed.length < 2 || typed === value?.name) return;
    try {
      const list = suggestions.length > 0 && debouncedInput === inputValue ? suggestions : await searchCommunes(typed);
      const exact = list.find((c) => normalize(c.name) === normalize(typed) || c.zipcode === typed);
      const match = exact ?? (acceptBestMatch ? list[0] : null);
      if (match) handleSelect(match);
      else if (list.length === 0) setNotFound(true);
    } catch {
      setFetchError(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyTypedCity(true);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="space-y-3" ref={wrapperRef}>
      <label className="text-sm font-medium flex items-center gap-2 text-slate-700">
        <MapPin className="w-4 h-4 text-slate-500" />
        Localisation
      </label>
      <div className="relative">
        <Input
          placeholder="Ville ou code postal..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={() => applyTypedCity(false)}
          autoComplete="off"
          className={cn(
            "bg-white pr-8 focus:ring-2 focus:ring-rose-500/20 transition-all",
            value ? "border-emerald-200 bg-emerald-50/30 text-emerald-900" : ""
          )}
        />
        <div className="absolute right-3 top-5 -translate-y-1/2">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
          ) : value ? (
            <Check className="h-4 w-4 text-emerald-500" />
          ) : null}
        </div>

        {/* Confirmed selection badge */}
        {value?.inseeCode && (
          <div className="text-[10px] text-slate-400 mt-1 px-1 flex justify-end font-mono">
            INSEE {value.inseeCode} · {value.zipcode}
          </div>
        )}

        {/* Error message */}
        {fetchError && !loading && (
          <div className="flex items-center gap-1.5 mt-1 px-1 text-[11px] text-amber-600">
            <AlertCircle className="h-3 w-3 shrink-0" />
            Impossible de charger les suggestions. Réessayez.
          </div>
        )}

        {notFound && !loading && !fetchError && (
          <div className="flex items-center gap-1.5 mt-1 px-1 text-[11px] text-amber-600">
            <AlertCircle className="h-3 w-3 shrink-0" />
            Aucune commune ne correspond.
          </div>
        )}

        {/* Suggestions dropdown */}
        {isOpen && suggestions.length > 0 && (
          <div className="absolute z-[100] w-full mt-1 bg-white rounded-md shadow-lg border border-slate-100 max-h-60 overflow-y-auto">
            {suggestions.map((commune) => (
              <div
                key={commune.inseeCode}
                role="option"
                aria-selected="false"
                className="w-full flex items-baseline gap-2 py-2 px-3 text-sm hover:bg-slate-50 cursor-pointer select-none"
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(commune);
                }}
              >
                <span className="font-medium text-slate-900">{commune.name}</span>
                <span className="text-xs text-slate-400 ml-auto shrink-0">
                  {commune.zipcode}
                  {commune.departement && ` · ${commune.departement}`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationFilter;
