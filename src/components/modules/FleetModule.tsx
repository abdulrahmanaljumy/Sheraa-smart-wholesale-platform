import { useState } from 'react';
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  ThermometerSnowflake,
  Coffee,
  Navigation,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function FleetModule() {
  const { deliveryStops, confirmStopDelivery, showToast } = useAppStore();
  const [activeTab, setActiveTab] = useState<'route' | 'quality'>('route');

  const userStop = deliveryStops.find((s) => s.id === 'stop-3');
  const deliveredCount = deliveryStops.filter((s) => s.status === 'delivered').length;

  const handleConfirmReceipt = () => {
    confirmStopDelivery('stop-3');
    showToast('تم تأكيد استلام ٣٥ كجم بن مختص وإغلاق إذن التسليم الرقمي بنجاح!');
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-emerald-600/30 border border-blue-500/30 flex items-center justify-center shadow-lg shadow-blue-950/10">
            <Truck className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              تتبع شاحنة التوصيل الموحدة (Consolidated Fleet)
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700">
                مسار حي العليا الذكي
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              توزيع طلبيات الجملة بشاحنة تبريد موحدة تزور المقاهي المشاركة في مسار لوجستي موفر
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 self-start md:self-auto text-xs">
          <button
            onClick={() => setActiveTab('route')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'route'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            مسار التوصيل والجدول
          </button>
          <button
            onClick={() => setActiveTab('quality')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'quality'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            فحص الجودة ودرجة الحرارة (SCA)
          </button>
        </div>
      </div>

      {/* Hero Live Status Card */}
      <div className="bg-gradient-to-l from-blue-600 via-teal-600 to-emerald-600 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              تتبع GPS مباشر للشاحنة #TRK-RYD-04
            </div>
            <h2 className="text-xl lg:text-2xl font-black">
              {userStop?.status === 'delivered'
                ? 'تم استلام الشحنة وتفريغها بنجاح في مقهاك! 🎉'
                : 'الشاحنة المبردة في طريقها إلى مقهى النخبة (محطتك الآن 🚚)'}
            </h2>
            <p className="text-xs text-white/90 max-w-xl">
              تفريغ 35 كجم من حبوب البن المختص الإثيوبي (قوجي درجة أولى) المحفوظة بدرجة حرارة 18°C
              ورطوبة مضبوطة.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {userStop?.status !== 'delivered' ? (
              <button
                onClick={handleConfirmReceipt}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-xs shadow-2xl transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                تأكيد الاستلام الرقمي وتوقيع البوليسة
              </button>
            ) : (
              <div className="px-5 py-3 rounded-2xl bg-emerald-500/30 border border-emerald-300/40 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                تم التوقيع الإلكتروني والاستلام ✓
              </div>
            )}
          </div>
        </div>

        {/* Quick metrics banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20 text-xs">
          <div>
            <div className="text-white/70">المحطات المنجزة:</div>
            <div className="text-lg font-bold">
              {deliveredCount} من {deliveryStops.length} مقاهي
            </div>
          </div>
          <div>
            <div className="text-white/70">درجة حرارة الشاحنة:</div>
            <div className="text-lg font-bold flex items-center gap-1 font-mono">
              <ThermometerSnowflake className="w-4 h-4 text-cyan-200" />
              18.2 °C (مثالية)
            </div>
          </div>
          <div>
            <div className="text-white/70">الوقت التقديري للمحطة:</div>
            <div className="text-lg font-bold font-mono">10:45 ص (الآن)</div>
          </div>
          <div>
            <div className="text-white/70">الوفر البيئي والمادي:</div>
            <div className="text-lg font-bold font-mono">وفر 7 رحلات ديزل</div>
          </div>
        </div>
      </div>

      {activeTab === 'route' ? (
        /* Route & Stops Timeline */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Navigation className="w-5 h-5 text-blue-500" />
              تسلسل محطات التوصيل لمقاهي التكتل في حي العليا
            </h3>
            <span className="text-xs text-slate-400">مسار محسن تلقائياً بالذكاء الاصطناعي</span>
          </div>

          <div className="relative border-r-2 border-slate-200 dark:border-slate-800 pr-6 mr-3 space-y-6">
            {deliveryStops.map((stop, index) => {
              const isUser = stop.id === 'stop-3';
              const isDelivered = stop.status === 'delivered';
              const isEnRoute = stop.status === 'en_route';

              return (
                <div key={stop.id} className="relative group">
                  {/* Timeline icon node */}
                  <div
                    className={`absolute -right-[35px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isDelivered
                        ? 'bg-emerald-500 text-white ring-4 ring-emerald-100 dark:ring-emerald-950'
                        : isEnRoute
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-950 animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isDelivered ? '✓' : index + 1}
                  </div>

                  {/* Stop Card */}
                  <div
                    className={`p-4 rounded-2xl border transition-all ${
                      isUser
                        ? 'bg-blue-50/60 dark:bg-blue-950/30 border-blue-300 dark:border-blue-700 ring-1 ring-blue-500/30'
                        : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {stop.cafeNameAr}
                          </h4>
                          {isUser && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-blue-600 text-white">
                              مقهاك
                            </span>
                          )}
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${
                              isDelivered
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : isEnRoute
                                ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {isDelivered
                              ? 'تم التسليم'
                              : isEnRoute
                              ? 'الشاحنة متواجدة الآن'
                              : 'في الانتظار'}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {stop.addressAr}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs font-mono">
                        <div>
                          <div className="text-slate-400 text-[10px]">الكمية:</div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {stop.quantity} {stop.unit}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-[10px]">الموعد:</div>
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                            <Clock className="w-3 h-3 text-blue-500" />
                            {stop.estimatedTime}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Quality & Inspection Tab */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Coffee className="w-5 h-5 text-amber-500" />
              بطاقة الفحص المخبري لمعايير جودة القهوة (SCA Standards)
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              شهادة الجودة معتمدة ✓
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-slate-500">تقييم SCA للدفعة:</span>
              <div className="text-2xl font-black text-amber-500">86.5 / 100</div>
              <p className="text-slate-600 dark:text-slate-400">
                حبوب قهوة مختصة خالية تماماً من العيوب الأولية (Specialty Grade 1).
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-slate-500">نسبة الرطوبة المقاسة:</span>
              <div className="text-2xl font-black text-blue-500">11.1٪</div>
              <p className="text-slate-600 dark:text-slate-400">
                ضمن النطاق القياسي المثالي لحفظ حبوب البن الخضراء والمحمصة (10-12%).
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-slate-500">تاريخ التحميص:</span>
              <div className="text-2xl font-black text-emerald-500 font-mono">قبل 48 ساعة</div>
              <p className="text-slate-600 dark:text-slate-400">
                محمصة طازجة من مصنع البُن الذهبي بالرياض، جاهزة لفك الغاز والاستخدام.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            <p className="text-slate-600 dark:text-slate-300">
              تم فحص الشحنة وتثبيت أقفال الحماية الرقمية قبل انطلاق الشاحنة من مستودع المصنع وفق
              متطلبات هيئة الغذاء والدواء السعودية (SFDA).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
