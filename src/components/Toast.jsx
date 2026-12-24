import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-[120] max-w-sm"
        >
          <div
            className={`glass-panel flex items-start gap-3 rounded-2xl px-4 py-3.5 text-sm shadow-2xl ${
              toast.type === 'error'
                ? 'border-rose-500/40'
                : toast.type === 'success'
                  ? 'border-accent/40'
                  : 'border-white/15'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            ) : toast.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent2" />
            )}
            <p className="flex-1 leading-relaxed text-slate-200">{toast.message}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close notification"
              className="text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
