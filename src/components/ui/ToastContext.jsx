import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, variant = 'success', duration = 4000 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        className="no-print fixed bottom-20 right-4 z-[60] flex w-[340px] max-w-[calc(100vw-2rem)] flex-col gap-2 md:bottom-auto md:top-[116px]"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon =
            t.variant === 'error'
              ? AlertCircle
              : t.variant === 'info'
                ? Info
                : CheckCircle2;
          const border =
            t.variant === 'error'
              ? 'border-red-200 bg-red-50 text-red-900'
              : t.variant === 'info'
                ? 'border-sky-200 bg-sky-50 text-sky-900'
                : 'border-forest-100 bg-white text-ink-900';
          return (
            <div
              key={t.id}
              className={`flex items-start gap-2.5 rounded-xl border p-3.5 shadow-panel ${border}`}
              role="status"
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  t.variant === 'error'
                    ? 'text-red-600'
                    : t.variant === 'info'
                      ? 'text-sky-600'
                      : 'text-forest-700'
                }`}
              />
              <div className="min-w-0 flex-1">
                {t.title && <p className="text-sm font-semibold">{t.title}</p>}
                {t.description && <p className="mt-0.5 text-xs opacity-85">{t.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="rounded p-0.5 opacity-60 hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}
