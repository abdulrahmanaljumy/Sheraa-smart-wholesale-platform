import { useState } from 'react';
import {
  Share2,
  AlertCircle,
  Plus,
  Coffee,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  Building2,
  Navigation,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function SwapModule() {
  const { p2pRequests, createP2pRequest, acceptP2pRequest } = useAppStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [itemName, setItemName] = useState('حليب شوفان باريستا');
  const [quantity, setQuantity] = useState(5);
  const [unit, setUnit] = useState('لتر');
  const [urgency, setUrgency] = useState<'high' | 'medium' | 'normal'>('high');
  const [price, setPrice] = useState(13);

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    createP2pRequest({
      fromCafeNameAr: 'مقهى النخبة (مقهاك)',
      itemNameAr: itemName,
      quantity,
      unit,
      distanceKm: 0.5,
      urgency,
      proposedPricePerUnit: price,
    });
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-rose-600/30 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-950/10">
            <Share2 className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              تبادل المخزون الطارئ بين الجيران (P2P Swap)
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                حي العليا — نطاق 2 كم
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              شبكة إعارة واستعارة فورية للمواد الأولية عند النفاد المفاجئ في أوقات الذروة
            </p>
          </div>
        </div>

        {/* SOS Action Button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-l from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-950/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          إرسال نداء استعارة طارئ (SOS)
        </button>
      </div>

      {/* Value Proposition Alert */}
      <div className="bg-gradient-to-l from-amber-50 via-rose-50/40 to-white dark:from-amber-950/20 dark:via-rose-950/20 dark:to-slate-900 border border-amber-200 dark:border-amber-800/40 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-500">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              نفد حليب الشوفان أو البن في عطلة نهاية الأسبوع؟
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              بدلاً من إغلاق المشروب أو الشراء بسعر تجزئة مضاعف، استعر أو اشترِ فوراً من مقهى مجاور
              بسعر الجملة ويصلك خلال 20 دقيقة.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 whitespace-nowrap">
          <ShieldCheck className="w-4 h-4" />
          ضمان التعويض في أول طلبية جماعية
        </div>
      </div>

      {/* Grid: Active Requests & Neighbor Cafes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Active Requests Stream (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>طلبات الاستعارة النشطة في الحي</span>
            <span>يتم التحديث كل دقيقة</span>
          </div>

          <div className="space-y-3.5">
            {p2pRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                        req.urgency === 'high'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800 animate-pulse'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
                      }`}
                    >
                      {req.urgency === 'high' ? 'عاجل جداً' : 'متوسط الأهمية'}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {req.timestamp}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-amber-500" />
                    {req.itemNameAr} —{' '}
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                      {req.quantity} {req.unit}
                    </span>
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {req.fromCafeNameAr}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5 text-blue-500" />
                      يبعد {req.distanceKm} كم فقط
                    </span>
                    <span>•</span>
                    <span>السعر المقترح: {req.proposedPricePerUnit} ر.س / وحدة</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 self-end sm:self-center">
                  {req.status === 'pending' ? (
                    <button
                      onClick={() => acceptP2pRequest(req.id)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      تزويد الجار بالكمية 🛵
                    </button>
                  ) : (
                    <span className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      تم التنسيق والمندوب في الطريق
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Neighbors Readiness List (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-500" />
              المقاهي المجاورة المتصلة بشبكة الدعم (حي العليا)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              مقاهي قريبة تمتلك فائض مخزون جاهز للإعارة الفورية
            </p>

            <div className="space-y-3">
              {[
                {
                  name: 'قهوة السحاب',
                  dist: '0.6 كم',
                  surplus: 'حليب شوفان، أكواب 8oz',
                  status: 'متصل ومتاح',
                },
                {
                  name: 'محمصة الفجر',
                  dist: '1.1 كم',
                  surplus: 'حبوب بن برازيلي، فلاتر قهوة',
                  status: 'متصل ومتاح',
                },
                {
                  name: 'كافيه الرمال',
                  dist: '1.5 كم',
                  surplus: 'سيروب فانيليا، مناديل',
                  status: 'متصل ومتاح',
                },
                {
                  name: 'مقهى الواحة',
                  dist: '1.8 كم',
                  surplus: 'سكر بني، أكواب باردة',
                  status: 'متصل ومتاح',
                },
              ].map((cafe, i) => (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">{cafe.name}</span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {cafe.status}
                    </span>
                  </div>
                  <div className="text-slate-500 text-[11px]">المسافة: {cafe.dist}</div>
                  <div className="text-slate-600 dark:text-slate-300 text-[11px]">
                    فائض متاح: <strong>{cafe.surplus}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SOS Creation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-rose-500" />
              إرسال نداء استعارة طارئ لمقاهي الحي
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              سيتم إرسال إشعار فوري لأقرب 8 مقاهي في نطاق حي العليا
            </p>

            <form onSubmit={handleSubmitRequest} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  المادة المطلوبة:
                </label>
                <select
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                >
                  <option value="حليب شوفان باريستا">حليب شوفان باريستا (كرتون أو لتر)</option>
                  <option value="حبوب بن إثيوبية قوجي">حبوب بن إثيوبية قوجي</option>
                  <option value="أكواب ورقية 8oz مع أغطية">أكواب ورقية 8oz مع أغطية</option>
                  <option value="سيروب فانيليا فرنسي">سيروب فانيليا فرنسي</option>
                  <option value="حليب طازج نادك / المراعي">حليب طازج كامل الدسم</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    الكمية:
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    الوحدة:
                  </label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    مستوى الإلحاح:
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as any)}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="high">عاجل جداً (خلال 30 دقيقة)</option>
                    <option value="medium">متوسط (خلال ساعتين)</option>
                    <option value="normal">عادي (خلال اليوم)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    السعر المقترح (ر.س/وحدة):
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  نشر النداء الفوري
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
