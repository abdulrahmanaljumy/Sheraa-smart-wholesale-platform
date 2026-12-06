import { useState, useEffect } from 'react';
import { Sparkles, Clock, Zap } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function FlashDealsTicker() {
  const { flashDeals, joinFlashDeal } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto rotate through deals every 7 seconds
  useEffect(() => {
    if (flashDeals.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % flashDeals.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [flashDeals.length]);

  if (flashDeals.length === 0) return null;

  const deal = flashDeals[currentIndex];

  return (
    <div className="bg-gradient-to-l from-slate-900 via-emerald-950 to-slate-900 text-white border-b border-emerald-500/20 px-4 py-2.5 transition-colors shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left / Start Info */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold text-[11px] animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-amber-300" />
            فرصة شراء جماعي عاجلة
          </div>

          <div className="flex items-center gap-2 truncate">
            <span className="font-bold text-white truncate">{deal.titleAr}</span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-emerald-300 font-semibold">
              متبقي {deal.remainingQty} {deal.unit} لفتح خصم {deal.nextDiscount}٪!
            </span>
          </div>
        </div>

        {/* Right / End Actions */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          {/* Countdown timer */}
          <div className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>ينتهي خلال: 01:14:32</span>
          </div>

          {/* Quick Join CTA */}
          <button
            onClick={() => joinFlashDeal(deal.id)}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-l from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-1 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            انضم الآن (خصم {deal.nextDiscount}٪)
          </button>

          {/* Slider navigation dots */}
          <div className="hidden lg:flex items-center gap-1 mr-2">
            {flashDeals.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentIndex === i ? 'w-4 bg-emerald-400' : 'bg-slate-700'
                }`}
                title={`عرض الفرصة ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
