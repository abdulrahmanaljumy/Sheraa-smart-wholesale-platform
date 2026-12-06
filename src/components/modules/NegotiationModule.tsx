import { useState, useEffect, useRef } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import {
  MessageSquare,
  Bot,
  Building2,
  Trophy,
  CreditCard,
  Truck,
  Star,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  FileText,
  DollarSign,
  TrendingDown,
  Shield,
  ArrowLeft,
  Code,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { marketPriceBaseline } from '@/data/mockData';
import type { NegotiationLog } from '@/types';

export default function NegotiationModule() {
  const {
    supplierOffers,
    negotiationLogs,
    invoiceSplits,
    isNegotiating,
    negotiationComplete,
    startNegotiation,
    clusterData,
    userCafeJoined,
    setActiveModule,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'contract' | 'json'>('contract');
  const [copiedJson, setCopiedJson] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll negotiation log container
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [negotiationLogs, isNegotiating]);

  // Chart data comparing suppliers with baseline
  const comparisonData = supplierOffers.map((offer) => ({
    name: offer.supplierNameAr,
    price: offer.unitPrice,
    isWinner: offer.isWinner,
    savings: marketPriceBaseline - offer.unitPrice,
  }));

  const winningOffer = supplierOffers.find((s) => s.isWinner) || supplierOffers[0];
  const totalVolume = clusterData.currentVolume;
  const totalSavings = (marketPriceBaseline - winningOffer.unitPrice) * totalVolume;

  const dealSummaryJson = {
    dealId: 'DEAL-GCC-2026-9941',
    timestamp: new Date().toISOString(),
    status: 'FINALIZED',
    commodity: {
      type: 'Specialty Coffee Beans',
      typeAr: clusterData.itemNameAr,
      grade: 'Specialty Grade 1 (85+ SCA)',
      totalQuantityKg: totalVolume,
    },
    buyerGroup: {
      clusterId: clusterData.clusterId,
      clusterName: clusterData.nameAr,
      neighborhood: clusterData.neighborhood,
      totalCafes: clusterData.joinedCafes,
    },
    winningSupplier: {
      id: winningOffer.id,
      name: winningOffer.supplierNameAr,
      nameEn: winningOffer.supplierNameEn,
      agreedUnitPriceSAR: winningOffer.unitPrice,
      marketBaselineSAR: marketPriceBaseline,
      unitDiscountPercent: `${Math.round(((marketPriceBaseline - winningOffer.unitPrice) / marketPriceBaseline) * 100)}%`,
      deliveryTimelineDays: winningOffer.deliveryDays,
      paymentTerms: winningOffer.paymentTermsAr,
    },
    financialMetrics: {
      totalOrderValueSAR: winningOffer.unitPrice * totalVolume,
      totalGroupSavingsSAR: totalSavings,
      currency: 'SAR',
    },
    automatedInvoiceSplitting: invoiceSplits.map((item) => ({
      cafeId: item.cafeId,
      cafeName: item.cafeNameAr,
      allocatedKg: item.orderVolume,
      unitPriceSAR: item.unitPrice,
      totalDueSAR: item.totalCost,
      savingsSAR: item.savings,
      deliveryEstimated: item.deliveryDate,
    })),
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(dealSummaryJson, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  // Helper for styling log badges based on type
  const getLogTypeBadge = (type: NegotiationLog['type']) => {
    switch (type) {
      case 'info':
        return {
          bg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          icon: <Bot className="w-4 h-4 text-blue-400" />,
          label: 'إشارة نظام',
        };
      case 'offer':
        return {
          bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          icon: <Building2 className="w-4 h-4 text-indigo-400" />,
          label: 'عرض مبدئي',
        };
      case 'counter':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          icon: <Sparkles className="w-4 h-4 text-amber-400" />,
          label: 'تفاوض وعرض مضاد',
        };
      case 'accept':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
          label: 'موافقة المورد',
        };
      case 'reject':
        return {
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          icon: <XCircle className="w-4 h-4 text-rose-400" />,
          label: 'استبعاد عرض',
        };
      case 'final':
        return {
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          icon: <Trophy className="w-4 h-4 text-amber-400" />,
          label: 'إبرام الصفقة',
        };
      default:
        return {
          bg: 'bg-slate-700/50 text-slate-300 border-slate-600/30',
          icon: <Bot className="w-4 h-4 text-slate-400" />,
          label: 'سجل',
        };
    }
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600/20 to-amber-600/20 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-950/10">
              <MessageSquare className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                غرفة التفاوض الآلي مع الموردين
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  AI Buyer Agent v2.4
                </span>
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                وكيل المشتريات الذكي يفاوض ٣ موردين معتمدين بالنيابة عن مقاهي حي العليا
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {!negotiationComplete && !isNegotiating && (
            <button
              onClick={startNegotiation}
              className="px-5 py-3 rounded-xl bg-gradient-to-l from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm flex items-center gap-2.5 transition-all duration-200 shadow-lg shadow-emerald-900/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-white" />
              بدء جلسة التفاوض الآلي
            </button>
          )}

          {isNegotiating && (
            <div className="px-5 py-3 rounded-xl bg-amber-100 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 text-sm font-bold flex items-center gap-2.5 animate-pulse">
              <Bot className="w-4 h-4 animate-spin text-amber-600" />
              الوكيل الذكي يفاوض الموردين الآن...
            </div>
          )}

          {negotiationComplete && (
            <button
              onClick={startNegotiation}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-semibold flex items-center gap-2 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              إعادة محاكاة التفاوض
            </button>
          )}
        </div>
      </div>

      {/* Warning banner if user hasn't joined cluster yet */}
      {!userCafeJoined && (
        <div className="bg-gradient-to-l from-amber-50 via-amber-100/50 to-white dark:from-amber-950/40 dark:via-amber-900/20 dark:to-slate-900 border border-amber-300 dark:border-amber-600/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                مقهاك (مقهى النخبة) لم ينضم رسمياً لحزمة الشراء الجماعي بعد!
              </h3>
              <p className="text-xs text-amber-800/80 dark:text-amber-300/80 mt-0.5">
                يمكنك معاينة جلسة التفاوض مباشرة، لكن انضمامك سيضيف ۳٥ كجم ويزيد قوة التفاوض للجميع.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveModule('clustering')}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap"
          >
            الانتقال لخريطة التجميع
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main 2-Column Grid: Live Negotiation Log & Supplier Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* RIGHT COLUMN in RTL (7 cols): Live Stream Chat Log */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 flex flex-col h-[520px] shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                سجل التفاوض المباشر (Multi-Agent Interaction)
              </h2>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {negotiationLogs.length} تفاعلات مسجلة
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 pl-2 custom-scrollbar">
            {negotiationLogs.length === 0 && !isNegotiating && (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center mb-3">
                  <Bot className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                </div>
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  جلسة التفاوض بانتظار الإشارة
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mb-4">
                  اضغط على زر "بدء جلسة التفاوض الآلي" ليقوم وكيل المشتريات الذكي بمراسلة الموردين وتخفيض الأسعار تلقائياً.
                </p>
                <button
                  onClick={startNegotiation}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md"
                >
                  <Play className="w-3.5 h-3.5" />
                  تشغيل الجلسة الآن
                </button>
              </div>
            )}

            {negotiationLogs.map((log) => {
              const badge = getLogTypeBadge(log.type);
              const isHighlight = log.type === 'final' || log.type === 'accept';
              return (
                <div
                  key={log.id}
                  className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                    isHighlight
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/40 shadow-sm'
                      : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-md border flex items-center gap-1.5 font-medium ${badge.bg}`}
                      >
                        {badge.icon}
                        {badge.label}
                      </span>
                      {log.supplier && (
                        <span className="text-[11px] text-slate-700 dark:text-slate-300 font-semibold bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                          {log.supplier}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono" dir="ltr">
                      {log.timestamp.split('T')[1]}
                    </span>
                  </div>

                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {log.agentActionAr}
                  </p>

                  {log.supplierResponseAr && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/60 p-2.5 rounded-xl border">
                      <div className="flex items-center gap-1.5 text-[11px] text-amber-600 dark:text-amber-400 font-semibold mb-1">
                        <Building2 className="w-3.5 h-3.5" />
                        رد المورد:
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {log.supplierResponseAr}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing indicator */}
            {isNegotiating && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 flex items-center gap-3">
                <Bot className="w-4 h-4 text-emerald-500 animate-bounce" />
                <div className="flex items-center gap-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">جاري تلقي الردود وتحليل هوامش الربح</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse delay-100"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse delay-200"></span>
                </div>
              </div>
            )}

            <div ref={logEndRef} />
          </div>
        </div>

        {/* LEFT COLUMN in RTL (5 cols): 3 Wholesale Supplier Offer Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-500" />
              عروض الموردين المتنافسين (۳ موردين)
            </h2>
            <span className="text-xs text-slate-400">سعر السوق المرجعي: ٤٨ ر.س</span>
          </div>

          <div className="space-y-3.5">
            {supplierOffers.map((supplier) => {
              const isWin = supplier.isWinner && negotiationComplete;
              return (
                <div
                  key={supplier.id}
                  className={`relative p-4 rounded-3xl border transition-all duration-300 ${
                    isWin
                      ? 'bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-amber-950/30 border-amber-400 dark:border-amber-500/60 shadow-lg ring-1 ring-amber-400/40'
                      : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                  }`}
                >
                  {/* Winning Badge Ribbon */}
                  {isWin && (
                    <div className="absolute -top-3 left-4 bg-gradient-to-l from-amber-500 to-amber-600 text-slate-950 text-[11px] font-black px-3 py-0.5 rounded-full shadow flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5" />
                      العرض الفائز الأفضل قيمة
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        {supplier.supplierNameAr}
                        <span className="text-[10px] text-slate-400 font-normal">
                          ({supplier.supplierNameEn})
                        </span>
                      </h3>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="font-bold text-slate-700 dark:text-slate-200">{supplier.rating}</span>
                        <span className="text-slate-400 text-[11px]">• حد أدنى {supplier.minOrderKg} كجم</span>
                      </div>
                    </div>

                    <div className="text-left" dir="ltr">
                      <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 flex items-baseline gap-1">
                        <span>{supplier.unitPrice}</span>
                        <span className="text-xs font-medium text-slate-400">ر.س/كجم</span>
                      </div>
                      <div className="text-[11px] text-emerald-600 dark:text-emerald-500/90 font-medium">
                        وفر {marketPriceBaseline - supplier.unitPrice} ر.س ({supplier.savingsPercent}٪)
                      </div>
                    </div>
                  </div>

                  {/* Badges details */}
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/40 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
                      <Truck className="w-3.5 h-3.5 text-blue-500" />
                      <span>التوصيل: <strong>{supplier.deliveryDays} أيام</strong></span>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/40 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
                      <CreditCard className="w-3.5 h-3.5 text-purple-500" />
                      <span>الدفع: <strong>{supplier.paymentTermsAr}</strong></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Price Benchmark Visualizer */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-sm">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-400 mb-3 flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
              مقارنة سعر الكيلوجرام مقابل خط الأساس
            </h4>
            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparisonData}
                  layout="vertical"
                  margin={{ top: 0, right: 10, left: 10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} horizontal={false} />
                  <XAxis type="number" domain={[30, 50]} stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v} ر.س`} />
                  <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={10} width={110} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      fontSize: '11px',
                    }}
                    formatter={(val: number) => [`${val} ر.س/كجم`, 'السعر']}
                  />
                  <ReferenceLine x={48} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'السوق (٤٨)', fill: '#ef4444', fontSize: 10 }} />
                  <Bar dataKey="price" radius={[0, 4, 4, 0]}>
                    {comparisonData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.isWinner ? '#10b981' : '#64748b'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Winner Deal Summary & Invoice Splitting (shown when negotiation is complete) */}
      {negotiationComplete && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Deal Header Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-amber-500/20 flex-shrink-0">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-300 dark:border-emerald-500/30">
                    تمت الترسية بنجاح ✓
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    عقد رقم #GCC-RYD-2026-441
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  صفقة التوريد الجماعي — {winningOffer.supplierNameAr}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  تم اعتماد الصفقة لجميع الـ {clusterData.joinedCafes} مقاهي المشتركة بوزن إجمالي {totalVolume} كجم
                </p>
              </div>
            </div>

            {/* View Switcher: Contract vs JSON */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60 self-start md:self-auto text-xs">
              <button
                onClick={() => setActiveTab('contract')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'contract'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                بطاقة العقد الرسمية
              </button>
              <button
                onClick={() => setActiveTab('json')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'json'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                مخرجات الذكاء الاصطناعي (JSON)
              </button>
            </div>
          </div>

          {/* 4 Financial Key Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
                <span>سعر الوحدة النهائي</span>
                <DollarSign className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {winningOffer.unitPrice} <span className="text-xs font-normal text-slate-400">ر.س / كجم</span>
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-500 mt-1">
                خصم {Math.round(((marketPriceBaseline - winningOffer.unitPrice) / marketPriceBaseline) * 100)}٪ عن سعر التجزئة
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
                <span>إجمالي وفر التكتل</span>
                <Trophy className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl font-black text-amber-600 dark:text-amber-300">
                {totalSavings.toLocaleString()} <span className="text-xs font-normal text-slate-400">ر.س</span>
              </div>
              <p className="text-[11px] text-amber-600 dark:text-amber-400/90 mt-1">
                توفير مباشر لـ {clusterData.joinedCafes} مقاهي
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
                <span>جدول التوصيل</span>
                <Truck className="w-4 h-4 text-blue-500" />
              </div>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-300">
                {winningOffer.deliveryDays} <span className="text-xs font-normal text-slate-400">أيام عمل</span>
              </div>
              <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1">
                توصيل موحد لباب كل مقهى
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
                <span>تسهيلات الدفع</span>
                <CreditCard className="w-4 h-4 text-purple-500" />
              </div>
              <div className="text-2xl font-black text-purple-600 dark:text-purple-300">
                {winningOffer.paymentTermsAr}
              </div>
              <p className="text-[11px] text-purple-600 dark:text-purple-400 mt-1">
                فاتورة ضريبية موحدة معتمدة
              </p>
            </div>
          </div>

          {/* TAB 1: CONTRACT & INVOICE SPLIT */}
          {activeTab === 'contract' && (
            <div className="space-y-6">
              {/* Automated Invoice Splitting Table */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden bg-white dark:bg-slate-950/40 shadow-sm">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      تقسيم الفاتورة المؤتمت على مقاهي التجمع (Automated Invoice Split)
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400">
                    تم تقسيم المبالغ حسب حصة كل متجر بدقة
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="bg-slate-100/70 dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 font-semibold">
                        <th className="py-3 px-4">المقهى المشارك</th>
                        <th className="py-3 px-4">الكمية المطلوبة</th>
                        <th className="py-3 px-4">سعر الكيلو المتفق</th>
                        <th className="py-3 px-4">إجمالي الفاتورة</th>
                        <th className="py-3 px-4 text-emerald-600 dark:text-emerald-400">صافي الوفر المحقق</th>
                        <th className="py-3 px-4">تاريخ التوصيل المتوقع</th>
                        <th className="py-3 px-4 text-center">حالة الدفع</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                      {invoiceSplits.map((item) => {
                        const isUserStore = item.cafeId === 'cafe-001';
                        return (
                          <tr
                            key={item.cafeId}
                            className={`transition-colors ${
                              isUserStore
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 font-bold text-slate-900 dark:text-white border-l-4 border-l-emerald-500'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                            }`}
                          >
                            <td className="py-3.5 px-4 flex items-center gap-2">
                              <span>{item.cafeNameAr}</span>
                              {isUserStore && (
                                <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                                  متجرك
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 font-mono font-medium">
                              {item.orderVolume} كجم
                            </td>
                            <td className="py-3.5 px-4 font-mono">
                              {item.unitPrice} ر.س
                            </td>
                            <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">
                              {item.totalCost.toLocaleString()} ر.س
                            </td>
                            <td className="py-3.5 px-4 font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                              +{item.savings.toLocaleString()} ر.س
                            </td>
                            <td className="py-3.5 px-4 text-slate-400 font-mono" dir="ltr">
                              {item.deliveryDate}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold">
                                جاهز للدفع الآلي
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700/80 font-bold text-slate-900 dark:text-white">
                      <tr>
                        <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400">الإجمالي المجمع للحي:</td>
                        <td className="py-3.5 px-4 font-mono text-emerald-600 dark:text-emerald-400">{totalVolume} كجم</td>
                        <td className="py-3.5 px-4 font-mono text-slate-500 dark:text-slate-400">٣٨ ر.س (متوسط)</td>
                        <td className="py-3.5 px-4 font-mono text-emerald-700 dark:text-emerald-300">
                          {(winningOffer.unitPrice * totalVolume).toLocaleString()} ر.س
                        </td>
                        <td className="py-3.5 px-4 font-mono text-amber-600 dark:text-amber-400">
                          +{totalSavings.toLocaleString()} ر.س
                        </td>
                        <td colSpan={2} className="py-3.5 px-4 text-left text-slate-400 text-xs">
                          خصم جماعي موحد ٢٠.٨٪
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  تم إصدار هذا العرض الرقمي بواسطة وكيل الشراء الذكي وفق معايير هيئة الزكاة والضريبة والجمارك (ZATCA).
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveModule('ledger')}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-2 transition-all"
                  >
                    <FileText className="w-4 h-4 text-emerald-500" />
                    عرض في سجل العمليات والفواتير
                  </button>
                  <button
                    onClick={() => alert('تم تأكيد حصة متجرك في الشراء الجماعي بنجاح!')}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-l from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-950/20 transition-all"
                  >
                    <CreditCard className="w-4 h-4" />
                    تأكيد الدفع المشترك (سداد / مدى)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STRUCTURED JSON VIEWER */}
          {activeTab === 'json' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5 font-mono">
                  <Code className="w-3.5 h-3.5 text-emerald-500" />
                  AI Agent Structured Deal Schema (v1.0-GCC)
                </span>
                <button
                  onClick={handleCopyJson}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  {copiedJson ? 'تم النسخ ✓' : 'نسخ كود JSON'}
                </button>
              </div>
              <div
                className="bg-slate-900 dark:bg-slate-950 p-4 rounded-2xl border border-slate-800 overflow-x-auto text-xs font-mono text-emerald-400 leading-relaxed max-h-96 custom-scrollbar"
                dir="ltr"
              >
                <pre>{JSON.stringify(dealSummaryJson, null, 2)}</pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
