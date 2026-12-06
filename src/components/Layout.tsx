import { useAppStore } from '@/store/useAppStore';
import {
  Package,
  LayoutDashboard,
  Network,
  MessageSquare,
  ShoppingCart,
  FileText,
  Share2,
  Truck,
  Coffee,
  MapPin,
  Sun,
  Moon,
} from 'lucide-react';
import type { ActiveModule } from '@/types';
import DashboardModule from '@/components/modules/DashboardModule';
import ClusteringModule from '@/components/modules/ClusteringModule';
import NegotiationModule from '@/components/modules/NegotiationModule';
import CartModule from '@/components/modules/CartModule';
import LedgerModule from '@/components/modules/LedgerModule';
import SwapModule from '@/components/modules/SwapModule';
import FleetModule from '@/components/modules/FleetModule';
import FlashDealsTicker from '@/components/FlashDealsTicker';
import Toast from '@/components/Toast';

interface NavItem {
  id: ActiveModule;
  labelAr: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export default function Layout() {
  const { activeModule, setActiveModule, theme, toggleTheme, cartItems, p2pRequests } =
    useAppStore();

  const pendingP2p = p2pRequests.filter((p) => p.status === 'pending').length;

  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      labelAr: 'لوحة التحكم والتنبؤ',
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      id: 'clustering',
      labelAr: 'خريطة التجميع الذكي',
      icon: <Network className="w-5 h-5" />,
    },
    {
      id: 'negotiation',
      labelAr: 'غرفة التفاوض الآلي',
      icon: <MessageSquare className="w-5 h-5" />,
      badge: 'AI',
    },
    {
      id: 'cart',
      labelAr: 'سلة الشراء التكتلية',
      icon: <ShoppingCart className="w-5 h-5" />,
      badge: cartItems.length > 0 ? cartItems.length : undefined,
    },
    {
      id: 'ledger',
      labelAr: 'سجل العمليات والوفر',
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: 'swap',
      labelAr: 'تبادل المخزون الطارئ (SOS)',
      icon: <Share2 className="w-5 h-5" />,
      badge: pendingP2p > 0 ? `${pendingP2p} طلب` : undefined,
    },
    {
      id: 'fleet',
      labelAr: 'شاحنة التوصيل الموحدة',
      icon: <Truck className="w-5 h-5" />,
    },
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardModule />;
      case 'clustering':
        return <ClusteringModule />;
      case 'negotiation':
        return <NegotiationModule />;
      case 'cart':
        return <CartModule />;
      case 'ledger':
        return <LedgerModule />;
      case 'swap':
        return <SwapModule />;
      case 'fleet':
        return <FleetModule />;
      default:
        return <DashboardModule />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200" dir="rtl">
      {/* Top Flash Deals Ticker */}
      <FlashDealsTicker />

      {/* Main Container with Sidebar + Content */}
      <div className="flex flex-1">
        {/* Sidebar — fixed on the right in RTL */}
        <aside className="fixed top-0 right-0 h-screen w-72 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col z-40 shadow-sm transition-colors duration-200">
          {/* Brand / Logo */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center text-white shadow-md shadow-emerald-900/20">
                <Package className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-black text-slate-900 dark:text-white leading-tight truncate">
                  منصة الشراء الجماعي الذكي
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium truncate">
                  سلسلة إمداد المقاهي المستقلة (GCC)
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto custom-scrollbar">
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 px-3 py-1 uppercase tracking-wider">
              الوحدات والعمليات
            </div>

            {navItems.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`${
                        isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.labelAr}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white text-emerald-700'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Cafe Info & Location Card */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 rounded-2xl p-3.5 flex items-center gap-3 shadow-sm">
              <div className="w-10 h-10 bg-amber-500/10 dark:bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400 flex-shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    مقهى النخبة
                  </p>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="متصل" />
                </div>
                <div className="flex items-center gap-1 mt-0.5 text-slate-400 dark:text-slate-400 text-[11px]">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>حي العليا، الرياض 🇸🇦</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 mr-72 min-h-screen flex flex-col">
          {/* Top Floating App Bar */}
          <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between transition-colors duration-200">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                شبكة الشراء التكتلي الموحد:
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                تكتل وسط الرياض (١٢ مقهى نشط)
              </span>
            </div>

            {/* Quick Actions in Header */}
            <div className="flex items-center gap-3">
              {/* Emergency SOS Shortcut */}
              <button
                onClick={() => setActiveModule('swap')}
                className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-rose-500" />
                تبادل طارئ (SOS)
              </button>

              {/* Cart Button Shortcut */}
              <button
                onClick={() => setActiveModule('cart')}
                className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                title="سلة الشراء التكتلية"
              >
                <ShoppingCart className="w-4 h-4" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Day / Night Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all shadow-sm flex items-center gap-1.5 text-xs font-semibold"
                title={theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline">نهاري</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-slate-600" />
                    <span className="hidden sm:inline">ليلي</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Module Content */}
          <main className="flex-1 p-6 lg:p-8 transition-all duration-300 ease-in-out">
            <div className="max-w-7xl mx-auto">{renderModule()}</div>
          </main>
        </div>
      </div>

      {/* Global Interactive Feedback Toast */}
      <Toast />
    </div>
  );
}
