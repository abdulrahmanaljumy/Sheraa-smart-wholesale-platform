import { useState } from 'react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  TrendingDown,
  Truck,
  CreditCard,
  Building,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  Package,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function CartModule() {
  const { cartItems, updateCartQty, removeFromCart, setActiveModule, showToast } = useAppStore();
  const [paymentOption, setPaymentOption] = useState<'escrow' | 'bnpl' | 'sadad'>('escrow');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Financial calculations
  const totalOriginal = cartItems.reduce(
    (acc, item) => acc + item.quantity * item.unitPriceOriginal,
    0
  );
  const totalDiscounted = cartItems.reduce(
    (acc, item) => acc + item.quantity * item.unitPriceDiscounted,
    0
  );
  const totalSavings = totalOriginal - totalDiscounted;
  const vatAmount = totalDiscounted * 0.15;
  const grandTotal = totalDiscounted + vatAmount;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      showToast('تم اعتماد حزم السلة وربطها بوكيل التفاوض الآلي!');
      setActiveModule('negotiation');
    }, 1200);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600/20 to-teal-600/30 dark:from-emerald-600/30 dark:to-teal-600/20 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-950/10">
            <ShoppingCart className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              سلة الشراء التكتلية الذكية
              <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                {cartItems.length} حزم نشطة
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              تجميع مستلزمات المقهى في طلبات جملة موحدة مع مقاهي الحي المحيطة
            </p>
          </div>
        </div>

        {/* Quick action back to dashboard */}
        <button
          onClick={() => setActiveModule('dashboard')}
          className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1.5 self-start md:self-auto py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          متابعة تصفح المخزون
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
            سلة الشراء التكتلية فارغة
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
            يمكنك إضافة أصناف المخزون التي تحتاجها من لوحة التحكم أو خريطة التجميع لتشارك مقاهي الحي
            في حزمة الشراء المجمعة.
          </p>
          <button
            onClick={() => setActiveModule('dashboard')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-md"
          >
            الانتقال للوحة المخزون
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items List (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
              <span>الأصناف التكتلية المضافة بالحي</span>
              <span>تحديث مباشر للأسعار والخصم</span>
            </div>

            {cartItems.map((item) => {
              const itemTotalOriginal = item.quantity * item.unitPriceOriginal;
              const itemTotalDiscounted = item.quantity * item.unitPriceDiscounted;
              const itemSavings = itemTotalOriginal - itemTotalDiscounted;

              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Item info */}
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                          خصم {item.discountPercent}٪
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {item.neighborhood}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {item.nameAr}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          السعر الفردي: <del>{item.unitPriceOriginal} ر.س</del>
                        </span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                          سعر التكتل: {item.unitPriceDiscounted} ر.س / {item.unit}
                        </span>
                      </div>
                    </div>

                    {/* Quantity counter & delete */}
                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-1">
                        <button
                          onClick={() => updateCartQty(item.id, -item.quantity > 5 ? -5 : -1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-14 text-center font-bold text-sm text-slate-900 dark:text-white font-mono">
                          {item.quantity} {item.unit}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.id, 5)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Pricing subtotal */}
                      <div className="text-left min-w-[90px]" dir="ltr">
                        <div className="text-base font-black text-slate-900 dark:text-white">
                          {itemTotalDiscounted.toLocaleString()} ر.س
                        </div>
                        <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                          وفّر {itemSavings.toLocaleString()} ر.س
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                        title="إزالة الصنف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Neighborhood Cluster Progress bar */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        تقدم حزمة الحي المجمعة نحو أعلى شريحة خصم:
                      </span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {item.currentVolume} من {item.targetVolume} {item.unit} ({item.clusterProgress}
                        ٪)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-emerald-500 to-teal-500 rounded-full transition-all duration-700"
                        style={{ width: `${item.clusterProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Smart Group Delivery Perk Card */}
            <div className="bg-gradient-to-l from-emerald-50 via-teal-50/50 to-white dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl p-4.5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-600/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  شاحنة التوصيل الموحدة لحي العليا مجانية بالكامل!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  بفضل اشتراكك مع المقاهي المجاورة، تم إلغاء رسوم الشحن الفردي وتوفير ما معدله 180 ر.س
                  لكل متجر.
                </p>
              </div>
            </div>
          </div>

          {/* Checkout & Financial Summary Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-emerald-500" />
                ملخص القيمة والتوفير
              </h2>

              {/* Price details */}
              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex justify-between">
                  <span>سعر السوق المفرد (بدون تكتل):</span>
                  <span className="font-mono text-slate-400 line-through">
                    {totalOriginal.toLocaleString()} ر.س
                  </span>
                </div>
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>وفر الشراء الجماعي التكتلي:</span>
                  <span className="font-mono">-{totalSavings.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span>قيمة المشتريات المخفضة:</span>
                  <span className="font-mono text-slate-900 dark:text-white font-bold">
                    {totalDiscounted.toLocaleString()} ر.س
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>رسوم التوصيل الموحد (حي العليا):</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    مجاناً (وفر 180 ر.س)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>ضريبة القيمة المضافة (15٪):</span>
                  <span className="font-mono">{vatAmount.toFixed(1)} ر.س</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-400">الإجمالي النهائي المطلوب:</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {grandTotal.toLocaleString()} <span className="text-xs font-normal">ر.س</span>
                  </div>
                </div>
                <div className="text-left text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-xl">
                  وفرت {Math.round((totalSavings / totalOriginal) * 100)}٪
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  طريقة الدفع والتسهيلات:
                </label>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <button
                    onClick={() => setPaymentOption('escrow')}
                    className={`p-3 rounded-xl border text-right transition-all flex items-start gap-2.5 ${
                      paymentOption === 'escrow'
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-300 ring-1 ring-emerald-500'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold flex items-center gap-1">
                        محفظة الضمان المشترك (B2B Escrow)
                        <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded">
                          موصى به
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        يُعلق المبلغ ولا يُسلّم للمورد إلا بعد الفحص والاستلام
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentOption('bnpl')}
                    className={`p-3 rounded-xl border text-right transition-all flex items-start gap-2.5 ${
                      paymentOption === 'bnpl'
                        ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-300 ring-1 ring-amber-500'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <Building className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">تمويل المنشآت (BNPL 60 يوماً)</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        استلم مخزونك وادفع بعد شهرين بشروط مرنة
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentOption('sadad')}
                    className={`p-3 rounded-xl border text-right transition-all flex items-start gap-2.5 ${
                      paymentOption === 'sadad'
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 text-blue-900 dark:text-blue-300 ring-1 ring-blue-500'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">سداد المنشآت / مدى B2B</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        دفع إلكتروني مباشر بفاتورة موحدة
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                disabled={isCheckingOut}
                onClick={handleCheckout}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-l from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-lg shadow-emerald-900/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 animate-spin" />
                    جاري ربط السلة بوكيل التفاوض...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    تأكيد الحزم وإرسالها لوكيل التفاوض 🚀
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
