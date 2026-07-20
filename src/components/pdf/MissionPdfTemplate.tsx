import React from 'react';
import type { Mission } from '../../types';

interface MissionPdfTemplateProps {
  mission: Mission;
  t: (key: string, options?: any) => string;
  language: string;
}

export const MissionPdfTemplate: React.FC<MissionPdfTemplateProps> = ({ mission, t, language }) => {
  const isRtl = language === 'ar';
  
  // Calculate total fees
  const totalFees = mission.fees.reduce((sum, fee) => sum + fee.amount, 0);
  const currency = mission.fees.length > 0 ? mission.fees[0].currency : 'SAR';

  const dateStr = new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  return (
    <div 
      className="bg-white text-slate-900 p-12 mx-auto"
      style={{ 
        width: '800px', // Fixed width to simulate A4 width in pixels
        minHeight: '1131px', // Fixed min-height (approx A4 aspect ratio)
        fontFamily: "'Tajawal', 'Inter', sans-serif" 
      }}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="border-b-2 border-emerald-800 pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-emerald-900 tracking-tight">Mission Saudi</h1>
          <p className="text-emerald-700/80 font-medium tracking-widest uppercase text-sm mt-1">
            {t('assistant.title', { defaultValue: 'Mission Guide' })}
          </p>
        </div>
        <div className={`text-sm text-slate-500 text-${isRtl ? 'left' : 'right'}`}>
          <p className="font-semibold text-slate-700">{t(`missions.${mission.id}.title`, { defaultValue: mission.title })}</p>
          <p>{dateStr}</p>
        </div>
      </div>

      {/* Overview */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">{t(`missions.${mission.id}.title`, { defaultValue: mission.title })}</h2>
        <p className="text-slate-600 leading-relaxed text-lg">
          {t(`missions.${mission.id}.detailedDescription`, { defaultValue: mission.detailedDescription })}
        </p>
      </div>

      {/* Key Details Grid */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
            {t('library.difficulty.easy').replace('Easy', 'Difficulty')} {/* Best effort generic header if missing */}
            Difficulty
          </p>
          <p className="text-xl font-semibold text-slate-800">
            {t(`library.difficulty.${mission.difficulty.toLowerCase()}`, { defaultValue: mission.difficulty })}
          </p>
        </div>
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
            Duration
          </p>
          <p className="text-xl font-semibold text-slate-800">
            {mission.estimatedDurationDays} Days
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div className="mb-10 page-break-inside-avoid">
        <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
          {t('dashboard.tabs.checklist', { defaultValue: 'Mission Checklist' })}
        </h3>
        <div className="space-y-4">
          {mission.checklist.map((step) => (
            <div key={step.id} className="flex gap-4 items-start">
              <div className="w-6 h-6 rounded-md border-2 border-slate-300 flex-shrink-0 mt-1"></div>
              <div>
                <p className="font-semibold text-slate-800 text-lg">
                  {t(`missions.${mission.id}.checklist.${step.id}.title`, { defaultValue: step.title })}
                </p>
                <p className="text-slate-600 mt-1">
                  {t(`missions.${mission.id}.checklist.${step.id}.description`, { defaultValue: step.description })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents */}
      {mission.documents.length > 0 && (
        <div className="mb-10 page-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
            {t('dashboard.tabs.documents', { defaultValue: 'Required Documents' })}
          </h3>
          <ul className="space-y-3">
            {mission.documents.map((doc) => (
              <li key={doc.id} className="flex gap-3 items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="font-medium text-slate-700">
                  {t(`missions.${mission.id}.documents.${doc.id}.name`, { defaultValue: doc.name })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Dependencies */}
      {mission.dependencies.length > 0 && (
        <div className="mb-10 page-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
            {t('dashboard.tabs.dependencies', { defaultValue: 'Dependencies' })}
          </h3>
          <ul className="space-y-3">
            {mission.dependencies.map((dep, index) => (
              <li key={index} className="flex gap-3 items-center">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="font-medium text-slate-700">
                  {t(`missions.${mission.id}.dependencies.${index}.name`, { defaultValue: dep.name })}
                </span>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  {dep.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fees */}
      {mission.fees.length > 0 && (
        <div className="mb-10 page-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
            {t('dashboard.tabs.fees', { defaultValue: 'Estimated Fees' })}
          </h3>
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
            {mission.fees.map((fee, index) => (
              <div key={index} className="flex justify-between items-center mb-3 last:mb-0">
                <span className="text-slate-700">
                  {t(`missions.${mission.id}.fees.${index}.name`, { defaultValue: fee.name })}
                </span>
                <span className="font-semibold text-slate-800">
                  {fee.amount} <span className="text-sm text-slate-500 font-normal">{fee.currency}</span>
                </span>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="font-bold text-slate-800">{t('dashboard.fees.total', { defaultValue: 'Total' })}</span>
              <span className="font-bold text-emerald-700 text-lg">
                {totalFees} <span className="text-sm font-normal">{currency}</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-16 pt-6 border-t border-slate-200 text-center">
        <p className="text-slate-400 font-medium text-sm">Generated by Mission Saudi</p>
        <p className="text-slate-400/80 text-xs mt-1">Helping people navigate life in Saudi Arabia.</p>
      </div>
    </div>
  );
};
