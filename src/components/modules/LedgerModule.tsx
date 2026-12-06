import { useState } from 'react';
import {
  FileText,
  DollarSign,
  TrendingDown,
  Trophy,
  ShieldCheck,
  Printer,
  X,
  QrCode,
  CheckCircle,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAppStore } from '@/store/useAppStore';
import { monthlySavingsHistory } from '@/data/mockData';
import type { TransactionRecord } from '@/types';

export default function LedgerModule() {
  const { transactionRecords, theme } = useAppStore();
  const [selectedInvoice, setSelectedInvoice] = useState<TransactionRecord | null>(null);

  // Totals calculations
  const cumulativeSavings = transactionRecords.reduce((acc, t) => acc + t.savingsAmount, 0);
  const totalSpend = transactionRecords.reduce((acc, t) => acc + t.totalAmount, 0);
  const completedDeals = transactionRecords.filter((t) => t.status === 'completed').length;

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8" dir="rtl">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-emerald-600/30 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-950/10">
            <Trophy className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              سجل العمليات والوفر التراكمي
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                محققات ٢٠٢٦
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              تتبع الأثر المالي للشراء الجماعي والفواتير الضريبية المعتمدة لهيئة ZATCA
            </p>
          </div>
        </div>

        {/* Total quick badge */}
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl px-4 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
            ROI
          </div>
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              إجمالي المشتريات: {totalSpend.toLocaleString()} ر.س
            </div>
            <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">
              الوفر: +{cumulativeSavings.toLocaleString()} ر.س
            </div>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
            <span>إجمالي الوفر التراكمي</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {cumulativeSavings.toLocaleString()}{' '}
            <span className="text-xs font-normal text-slate-400">ر.س</span>
          </div>
          <p className="text-[11px] text-emerald-500 mt-1 flex items-center gap-1 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            وفر يعادل تشغيل باريستا لمدة شهرين!
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
            <span>متوسط نسبة الخصم</span>
            <TrendingDown className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            24.2٪ <span className="text-xs font-normal text-slate-400">عن التجزئة</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            مقارنة بأسعار التوريد الفردي
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
            <span>الصفقات المكتملة</span>
            <Trophy className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {completedDeals} صفقات
          </div>
          <p className="text-[11px] text-blue-500 mt-1">بنسبة تسليم ناجحة 100٪</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-2">
            <span>محفظة الضمان (Escrow)</span>
            <ShieldCheck className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
            1,330 <span className="text-xs font-normal text-slate-400">ر.س معلق</span>
          </div>
          <p className="text-[11px] text-purple-500 mt-1">صفقة البن قيد التوصيل</p>
        </div>
      </div>

      {/* Monthly Savings Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              منحنى التوفير الشهري للمقهى (الإنفاق الفعلي مقابل سعر التجزئة العادي)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              مقارنة شهرية تثبت جدوى التكتل الجغرافي وخفض تكاليف المواد الأولية
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
              سعر السوق (التجزئة)
            </span>
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              سعر التكتل المخفض
            </span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlySavingsHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spendGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="benchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} />
              <XAxis dataKey="month" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} />
              <YAxis stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} tickFormatter={(v) => `${v} ر.س`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0f172a' : '#ffffff',
                  borderColor: isDark ? '#334155' : '#cbd5e1',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: isDark ? '#ffffff' : '#000000',
                }}
                formatter={(val: number, name: string) => [
                  `${val.toLocaleString()} ر.س`,
                  name === 'actualSpend' ? 'الإنفاق عبر المنصة' : 'تكلفة التجزئة المعتادة',
                ]}
              />
              <Area type="monotone" dataKey="marketBenchmark" stroke="#94a3b8" strokeWidth={2} fill="url(#benchGrad)" />
              <Area type="monotone" dataKey="actualSpend" stroke="#10b981" strokeWidth={3} fill="url(#spendGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions & Invoices Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              سجل الفواتير الضريبية وعمليات الشراء السابقة
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            جميع الفواتير معتمدة ومطابقة لمواصفات ZATCA
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 font-semibold">
                <th className="py-3.5 px-4">رقم الفاتورة</th>
                <th className="py-3.5 px-4">التاريخ</th>
                <th className="py-3.5 px-4">الصنف والتكتل</th>
                <th className="py-3.5 px-4">الكمية</th>
                <th className="py-3.5 px-4">قيمة الفاتورة</th>
                <th className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400">الوفر المحقق</th>
                <th className="py-3.5 px-4">الحالة</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactionRecords.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors text-slate-700 dark:text-slate-300"
                >
                  <td className="py-4 px-4 font-mono font-bold text-slate-900 dark:text-white">
                    {t.invoiceNo}
                  </td>
                  <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-mono" dir="ltr">
                    {t.date}
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{t.itemNameAr}</div>
                    <div className="text-[11px] text-slate-400">{t.clusterNameAr}</div>
                  </td>
                  <td className="py-4 px-4 font-mono">
                    {t.quantity} {t.unit}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-slate-900 dark:text-white">
                    {t.totalAmount.toLocaleString()} ر.س
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    +{t.savingsAmount.toLocaleString()} ر.س ({t.savingsPercent}٪)
                  </td>
                  <td className="py-4 px-4">
                    {t.status === 'completed' && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 inline-flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        مكتملة ومستلمة
                      </span>
                    )}
                    {t.status === 'in_delivery' && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700 inline-flex items-center gap-1 animate-pulse">
                        <Clock className="w-3 h-3" />
                        قيد التوصيل اليوم
                      </span>
                    )}
                    {t.status === 'escrow_held' && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        محفوظة بالضمان
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => setSelectedInvoice(t)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-700 dark:text-slate-300 font-semibold transition-all inline-flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      عرض الفاتورة
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ZATCA Tax Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600 dark:hover:text-white p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Invoice Top Header */}
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
              <div className="space-y-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700">
                  فاتورة ضريبية مبسطة (ZATCA e-Invoice)
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                  منصة الشراء الجماعي الذكي لدول الخليج
                </h3>
                <p className="text-xs text-slate-400">الرقم الضريبي: 31094827100003</p>
              </div>
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300">
                <QrCode className="w-12 h-12" />
              </div>
            </div>

            {/* Buyer and Supplier details */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl">
              <div className="space-y-1">
                <span className="text-slate-400">المشتري (المقهى المشارك):</span>
                <div className="font-bold text-slate-900 dark:text-white">مقهى النخبة</div>
                <div className="text-slate-500">حي العليا، الرياض — س.ت: 1010892341</div>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400">المورد المعتمد:</span>
                <div className="font-bold text-slate-900 dark:text-white">
                  {selectedInvoice.supplierNameAr}
                </div>
                <div className="text-slate-500">طريقة السداد: {selectedInvoice.paymentMethod}</div>
              </div>
            </div>

            {/* Line items table */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="py-2.5 px-3">الوصف</th>
                    <th className="py-2.5 px-3">الكمية</th>
                    <th className="py-2.5 px-3">سعر الوحدة</th>
                    <th className="py-2.5 px-3">الإجمالي (شامل الوفر)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white">
                      {selectedInvoice.itemNameAr} ({selectedInvoice.clusterNameAr})
                    </td>
                    <td className="py-3 px-3 font-mono">
                      {selectedInvoice.quantity} {selectedInvoice.unit}
                    </td>
                    <td className="py-3 px-3 font-mono">{selectedInvoice.unitPrice} ر.س</td>
                    <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">
                      {selectedInvoice.totalAmount.toLocaleString()} ر.س
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Financial summary breakdown */}
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800 pt-3">
              <div className="flex justify-between">
                <span>المبلغ الصافي:</span>
                <span className="font-mono">{selectedInvoice.totalAmount.toLocaleString()} ر.س</span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                <span>صافي الوفر المحقق بفضل الشراء الجماعي:</span>
                <span className="font-mono">
                  -{selectedInvoice.savingsAmount.toLocaleString()} ر.س (
                  {selectedInvoice.savingsPercent}٪)
                </span>
              </div>
              <div className="flex justify-between">
                <span>ضريبة القيمة المضافة (15٪ مشمولة):</span>
                <span className="font-mono">
                  {(selectedInvoice.totalAmount * 0.15).toFixed(2)} ر.س
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                <span>المبلغ الإجمالي المسدد:</span>
                <span className="font-mono">
                  {(selectedInvoice.totalAmount * 1.15).toFixed(2)} ر.س
                </span>
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-400">
                تم التحقق من التوقيع الرقمي لهيئة الزكاة والضريبة والجمارك ✓
              </span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center gap-1.5 shadow"
              >
                <Printer className="w-4 h-4" />
                طباعة الفاتورة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
