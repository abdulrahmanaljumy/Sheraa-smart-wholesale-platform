import { CheckCircle2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function Toast() {
  const { toastMessage } = useAppStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md animate-bounce-short" dir="rtl">
      <div className="bg-slate-900/95 text-white dark:bg-emerald-950/95 dark:text-emerald-100 border border-emerald-500/50 rounded-2xl p-4 shadow-2xl backdrop-blur-md flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="text-xs font-semibold leading-relaxed">{toastMessage}</div>
      </div>
    </div>
  );
}
