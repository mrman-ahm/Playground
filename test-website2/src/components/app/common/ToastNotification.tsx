import React from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toasts, dismissToast } = useOperations();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        const icons = {
          success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
          alert: <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />,
          warning: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />,
          info: <Info className="w-4 h-4 text-blue-400 shrink-0" />
        };

        const borders = {
          success: 'border-emerald-500/30 bg-[#0c1814]/95 text-emerald-100',
          alert: 'border-red-500/40 bg-[#1c0e12]/95 text-red-100',
          warning: 'border-amber-500/30 bg-[#1a140b]/95 text-amber-100',
          info: 'border-blue-500/30 bg-[#0d1524]/95 text-blue-100'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3 rounded-lg border shadow-modal backdrop-blur-md flex items-start justify-between gap-3 transition-all duration-200 ${borders[toast.type]}`}
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5">{icons[toast.type]}</span>
              <div>
                <div className="text-xs font-semibold">{toast.title}</div>
                <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">{toast.message}</div>
              </div>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-white p-0.5 rounded transition-colors"
              aria-label="Dismiss alert"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
