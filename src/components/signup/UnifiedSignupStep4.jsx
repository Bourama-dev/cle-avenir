import React from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap, Briefcase, Search, User } from 'lucide-react';
import { STATUS_OPTIONS, EDUCATION_LEVELS } from '@/data/profileOptions';

const STATUS_ICONS = {
  'Élève': BookOpen, 'Étudiant': GraduationCap, "En recherche d'emploi": Search, 'Salarié': Briefcase, 'Autre': User,
};
const statuses = STATUS_OPTIONS.map((label, i) => ({ id: `status-${i}`, label, icon: STATUS_ICONS[label] }));

const UnifiedSignupStep4 = ({ formData, handleFieldChange, errors, onNext, onPrev }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Profil Professionnel</h2>
        <p className="text-slate-500">Aidez-nous à comprendre votre parcours.</p>
      </div>

      <div className="space-y-6">
        {/* Status Selection - Wrapped in RadioGroup */}
        <div className="space-y-3">
            <Label className="text-base font-semibold text-slate-700">Situation actuelle</Label>
            <RadioGroup
                value={formData.current_status}
                onValueChange={(val) => handleFieldChange('current_status', val)}
                className="grid grid-cols-2 gap-3"
            >
                {statuses.map((status) => (
                    <div key={status.id} className="last:col-span-2">
                        <RadioGroupItem value={status.label} id={status.id} className="peer sr-only" />
                        <Label
                            htmlFor={status.id}
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-slate-50 h-24 shadow-sm
                            ${formData.current_status === status.label
                                ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-md ring-1 ring-blue-200'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }
                            `}
                        >
                            <status.icon className={`w-6 h-6 mb-2 ${formData.current_status === status.label ? 'text-blue-600' : 'text-slate-400'}`} />
                            <span className="font-medium text-sm text-center">{status.label}</span>
                        </Label>
                    </div>
                ))}
            </RadioGroup>
            {errors.current_status && <p className="text-xs text-red-500 font-medium">{errors.current_status}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label className="font-semibold text-slate-700">Niveau d'études</Label>
                <Select
                    value={formData.education_level}
                    onValueChange={(val) => handleFieldChange('education_level', val)}
                >
                    <SelectTrigger className={`bg-white border-slate-200 ${errors.education_level ? "border-red-500 ring-red-100" : ""}`}>
                        <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                        {EDUCATION_LEVELS.map((lvl) => (
                            <SelectItem key={lvl} value={lvl}>{lvl}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors.education_level && <p className="text-xs text-red-500 font-medium">{errors.education_level}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="fieldOfStudy" className="font-semibold text-slate-700">Domaine d'activité / Études</Label>
                <Input
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy || ''}
                    onChange={(e) => handleFieldChange('fieldOfStudy', e.target.value)}
                    placeholder="Ex: Informatique, Commerce..."
                    className="bg-white border-slate-200"
                />
            </div>
        </div>

        {/* Long Studies */}
        <div className="space-y-3">
            <Label className="text-base font-semibold text-slate-700">Souhaitez-vous poursuivre de longues études ?</Label>
            <RadioGroup
                value={formData.wants_long_studies || ''}
                onValueChange={(val) => handleFieldChange('wants_long_studies', val)}
                className="grid grid-cols-2 gap-3"
            >
                {[
                    { id: 'long-studies-yes', label: 'Oui' },
                    { id: 'long-studies-no', label: 'Non' }
                ].map((option) => (
                    <div key={option.id}>
                        <RadioGroupItem value={option.label} id={option.id} className="peer sr-only" />
                        <Label
                            htmlFor={option.id}
                            className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all h-24 shadow-sm
                            ${formData.wants_long_studies === option.label
                                ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-md ring-1 ring-blue-200'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }
                            `}
                        >
                            <span className="font-medium text-sm">{option.label}</span>
                        </Label>
                    </div>
                ))}
            </RadioGroup>
            {errors.wants_long_studies && <p className="text-xs text-red-500 font-medium">{errors.wants_long_studies}</p>}
        </div>

      </div>

      <div className="flex gap-4 pt-6">
        <Button variant="outline" onClick={onPrev} className="flex-1 border-slate-200 hover:bg-slate-50 h-12 rounded-xl">
          <ArrowLeft className="mr-2 w-4 h-4" /> Retour
        </Button>
        <Button onClick={onNext} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-200 h-12 rounded-xl transition-all hover:-translate-y-0.5">
          Suivant <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default UnifiedSignupStep4;