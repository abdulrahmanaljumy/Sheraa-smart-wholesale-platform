import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Package,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Coffee,
  Milk,
  CupSoda,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { demandForecast } from '../../data/mockData';
import type { InventoryItem } from '../../types';

const getCategoryIcon = (category: InventoryItem['category']) => {
  switch (category) {
    case 'coffee':
      return Coffee;
    case 'dairy':
      return Milk;
    case 'packaging':
      return CupSoda;
    case 'sweetener':
      return ShoppingBag;
    default:
      return Package;
  }
};

const getStockColor = (daysUntilStockout: number) => {
  if (daysUntilStockout < 4) {
    return {
      bar: 'bg-rose-500',
      text: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-400/60 dark:border-rose-500/60',
      shadow: 'shadow-rose-500/10',
    };
  }
  if (daysUntilStockout < 7) {
    return {
      bar: 'bg-amber-500',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-400/60 dark:border-amber-500/40',
      shadow: 'shadow-amber-500/10',
    };
  }
  return {
    bar: 'bg-emerald-500',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-400/50 dark:border-emerald-500/30',
    shadow: 'shadow-emerald-500/10',
  };
};

const getStockPercentage = (item: InventoryItem) => {
  const maxStock = item.dailyUsage * 30;
  return Math.min((item.currentStock / maxStock) * 100, 100);
};

export default function DashboardModule() {
  const { inventoryItems, setActiveModule, clusterData, userCafeJoined, addToCart, theme } =
    useAppStore();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const isDark = theme === 'dark';

  const handleAddItemToCart = (item: InventoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: `cart-${Date.now()}-${item.id}`,
      itemId: item.id,
      nameAr: item.nameAr,
      category: item.category,
      quantity: item.category === 'packaging' ? 1000 : 25,
      unit: item.unit,
      unitPriceOriginal: item.category === 'coffee' ? 48 : 22,
      unitPriceDiscounted: item.category === 'coffee' ? 38 : 16,
      clusterProgress: 84,
      targetVolume: 500,
      currentVolume: 420,
      discountPercent: 20.8,
      neighborhood: 'حي العليا، الرياض',
    });
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Section 1: Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 dark:bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">لوحة تحكم المتجر</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              مقهى النخبة — حي العليا، الرياض 🇸🇦
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveModule('cart')}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            عرض حزم التكتل بالسلة
          </button>
        </div>
      </div>

      {/* Section 2: Inventory Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {inventoryItems.map((item) => {
          const IconComponent = getCategoryIcon(item.category);
          const colors = getStockColor(item.daysUntilStockout);
          const stockPct = getStockPercentage(item);
          const isCritical = item.daysUntilStockout < 4;

          return (
            <div
              key={item.id}
              className={`
                relative bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm
                transition-all duration-300 ease-out cursor-pointer group
                hover:shadow-md hover:scale-[1.01]
                ${isCritical ? `${colors.border} ring-1 ring-rose-500/30` : 'border-slate-200 dark:border-slate-800'}
                ${hoveredCard === item.id ? colors.shadow : ''}
              `}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {isCritical && (
                <div className="absolute top-3 left-3">
                  <AlertTriangle className="w-4 h-4 text-rose-500 animate-bounce" />
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isCritical
                      ? 'bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                      : item.daysUntilStockout < 7
                      ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
                      : 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-slate-900 dark:text-white font-bold text-sm leading-tight">
                  {item.nameAr}
                </h3>
              </div>

              {/* Stock Level Bar */}
              <div className="mb-3">
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${colors.bar}`}
                    style={{ width: `${stockPct}%` }}
                  />
                </div>
              </div>

              {/* Current Stock */}
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-slate-900 dark:text-white font-black text-xl font-mono">
                  {item.currentStock.toLocaleString()}
                </span>
                <span className="text-slate-400 text-xs">{item.unit}</span>
              </div>

              {/* Days Until Stockout */}
              <div className={`flex items-center justify-between text-xs mt-3 pt-2 border-t border-slate-100 dark:border-slate-800`}>
                <span className={`flex items-center gap-1 font-semibold ${colors.text}`}>
                  <Clock className="w-3.5 h-3.5" />
                  ينفد خلال {item.daysUntilStockout} أيام
                </span>
                <button
                  onClick={(e) => handleAddItemToCart(item, e)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5"
                  title="أضف للتكتل الجماعي"
                >
                  <Plus className="w-3 h-3" />
                  أضف للتكتل
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Section 3: AI Demand Forecast Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 dark:bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                التنبؤ بالطلب بالذكاء الاصطناعي (AI Demand Forecast)
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                تحليل وتوقع استهلاك حبوب القهوة المختصة استناداً لسرعة مبيعات الكاشير (POS Velocity)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Predicted Stockout Date */}
            <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 rounded-2xl px-4 py-2 text-center">
              <p className="text-rose-600 dark:text-rose-400 text-xs mb-0.5 font-semibold">
                متوقع نفاد المخزون
              </p>
              <p className="text-slate-900 dark:text-white font-black text-sm">١٤ نوفمبر ٢٠٢٦</p>
            </div>

            {/* Confidence Badge */}
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl px-4 py-2 text-center">
              <p className="text-emerald-600 dark:text-emerald-400 text-xs mb-0.5 font-semibold">
                دقة التنبؤ
              </p>
              <p className="text-slate-900 dark:text-white font-black text-sm">٩٢٪</p>
            </div>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={demandForecast.weeklyForecast} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} dx={-10} orientation="right" />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0f172a' : '#ffffff',
                  borderColor: isDark ? '#334155' : '#cbd5e1',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: isDark ? '#ffffff' : '#000000',
                }}
                formatter={(val: number, name: string) => [`${val} كجم`, name === 'predicted' ? 'الطلب المتوقع' : 'الطلب الفعلي']}
              />
              <Area type="monotone" dataKey="predicted" stroke="#10B981" strokeWidth={2.5} fill="url(#predictedGradient)" />
              <Area type="monotone" dataKey="actual" stroke="#F59E0B" strokeWidth={2} strokeDasharray="6 4" fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span>الطلب المتوقع بالذكاء الاصطناعي</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-amber-400" />
            <span>الطلب الفعلي المسجل بنقاط البيع</span>
          </div>
        </div>
      </div>

      {/* Section 4: Smart Action Card */}
      <div className="bg-gradient-to-l from-emerald-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">إجراء ذكي مقترح (AI Recommendation)</h2>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            بناءً على تحليل معدل استهلاك متجرك واقتراب نفاد حبوب البن المختص، نوصي بالانضمام الفوري
            لحزمة حي العليا الجارية لرفع الكمية وتفعيل شريحة الخصم الذهبية (٢٢٪) قبل نفاد الكمية.
          </p>

          {/* CTA Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setActiveModule('clustering')}
              className={`
                w-full sm:w-auto py-3.5 px-8 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg
                ${
                  userCafeJoined
                    ? 'bg-emerald-900/60 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-900'
                    : 'bg-gradient-to-l from-emerald-500 to-teal-400 text-slate-950 hover:from-emerald-400 hover:to-teal-300 hover:scale-[1.02]'
                }
              `}
            >
              {userCafeJoined ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  ✓ تم الانضمام لحزمة الحي — عرض تفاصيل العقد
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  انضم لحزمة الشراء الجماعي بالحي 🚀
                </span>
              )}
            </button>

            <span className="text-xs text-slate-400">
              {clusterData.joinedCafes} مقاهي منضمة حالياً • التوصيل مجاني وموحد
            </span>
          </div>

          {/* Cluster Progress */}
          <div className="mt-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 max-w-xl">
            <div className="flex items-center justify-between mb-2 text-xs">
              <span className="text-slate-400">
                تقدم الحزمة الحالية ({clusterData.itemNameAr})
              </span>
              <span className="text-amber-400 font-bold">خصم {clusterData.currentDiscount}٪ متاح</span>
            </div>

            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-teal-400 transition-all duration-1000 ease-out"
                style={{
                  width: `${Math.min((clusterData.currentVolume / clusterData.targetVolume) * 100, 100)}%`,
                }}
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-mono">
                {clusterData.currentVolume} من {clusterData.targetVolume} {clusterData.unit}
              </span>
              <span className="text-emerald-400 font-bold font-mono">
                {Math.round((clusterData.currentVolume / clusterData.targetVolume) * 100)}٪
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
