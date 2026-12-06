import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import type {
  ActiveModule,
  InventoryItem,
  ClusterData,
  CafeNode,
  SupplierOffer,
  NegotiationLog,
  InvoiceSplit,
  CartItem,
  TransactionRecord,
  P2PExchangeRequest,
  DeliveryStop,
  FlashDeal,
} from '@/types';
import {
  inventoryItems as mockInventory,
  clusterData as mockCluster,
  cafeNodes as mockCafes,
  supplierOffers as mockSuppliers,
  negotiationLogs as mockLogs,
  invoiceSplits as mockInvoices,
  initialCartItems,
  transactionRecords as mockTransactions,
  p2pRequests as mockP2p,
  deliveryStops as mockStops,
  flashDeals as mockDeals,
} from '@/data/mockData';

interface AppState {
  // Theme
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Active Screen
  activeModule: ActiveModule;
  setActiveModule: (module: ActiveModule) => void;

  // Inventory & Forecasting
  inventoryItems: InventoryItem[];

  // Clustering
  clusterData: ClusterData;
  cafeNodes: CafeNode[];
  userCafeJoined: boolean;
  joinCluster: () => void;

  // Negotiation
  supplierOffers: SupplierOffer[];
  negotiationLogs: NegotiationLog[];
  invoiceSplits: InvoiceSplit[];
  isNegotiating: boolean;
  negotiationComplete: boolean;
  startNegotiation: () => void;

  // Smart Cart (Multi-Cluster Cart)
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQty: (cartId: string, delta: number) => void;
  clearCart: () => void;

  // Transactions & Invoices (Ledger)
  transactionRecords: TransactionRecord[];

  // P2P Emergency Swap
  p2pRequests: P2PExchangeRequest[];
  createP2pRequest: (req: Omit<P2PExchangeRequest, 'id' | 'timestamp' | 'status'>) => void;
  acceptP2pRequest: (id: string) => void;

  // Consolidated Delivery Fleet
  deliveryStops: DeliveryStop[];
  confirmStopDelivery: (stopId: string) => void;

  // Flash Deals Ticker
  flashDeals: FlashDeal[];
  joinFlashDeal: (dealId: string) => void;

  // Global Toast Feedback
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Theme state: defaults to dark
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('gcc_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Sync theme with DOM document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
    localStorage.setItem('gcc_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const [inventoryItems] = useState<InventoryItem[]>(mockInventory);
  const [clusterData, setClusterData] = useState<ClusterData>({ ...mockCluster });
  const [cafeNodes, setCafeNodes] = useState<CafeNode[]>(mockCafes);
  const [supplierOffers] = useState<SupplierOffer[]>(mockSuppliers);
  const [negotiationLogs, setNegotiationLogs] = useState<NegotiationLog[]>([]);
  const [invoiceSplits] = useState<InvoiceSplit[]>(mockInvoices);
  const [isNegotiating, setIsNegotiating] = useState(false);
  const [negotiationComplete, setNegotiationComplete] = useState(false);
  const [userCafeJoined, setUserCafeJoined] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Smart Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);

  // Transactions state
  const [transactionRecords] = useState<TransactionRecord[]>(mockTransactions);

  // P2P Emergency Swap state
  const [p2pRequests, setP2pRequests] = useState<P2PExchangeRequest[]>(mockP2p);

  // Delivery Stops state
  const [deliveryStops, setDeliveryStops] = useState<DeliveryStop[]>(mockStops);

  // Flash Deals state
  const [flashDeals, setFlashDeals] = useState<FlashDeal[]>(mockDeals);

  // Global Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const joinCluster = useCallback(() => {
    if (userCafeJoined) return;

    setClusterData((prev) => {
      const newVolume = prev.currentVolume + 35;
      const newJoinedCafes = prev.joinedCafes + 1;

      // Recalculate discount based on tiers
      let newDiscount = prev.currentDiscount;
      for (const tier of prev.discountTiers) {
        if (newVolume >= tier.minVolume) {
          newDiscount = tier.discount;
        }
      }

      return {
        ...prev,
        currentVolume: newVolume,
        joinedCafes: newJoinedCafes,
        currentDiscount: newDiscount,
      };
    });

    setCafeNodes((prev) =>
      prev.map((c) => (c.id === 'cafe-001' ? { ...c, joinedCluster: true } : c))
    );

    setUserCafeJoined(true);
    showToast('تم الانضمام لحزمة حبوب القهوة بنجاح (+٣٥ كجم) وتم تفعيل الخصم الذهبي ٢٢٪!');
  }, [userCafeJoined, showToast]);

  const startNegotiation = useCallback(() => {
    if (isNegotiating) return;

    // Clear any existing timers
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setIsNegotiating(true);
    setNegotiationComplete(false);
    setNegotiationLogs([]);
    showToast('بدأت محاكاة التفاوض الآلي عبر وكيل الذكاء الاصطناعي مع ٣ موردين...');

    // Reveal logs one by one with delays
    mockLogs.forEach((log, index) => {
      const timer = setTimeout(() => {
        setNegotiationLogs((prev) => [...prev, log]);

        // After the last log, mark negotiation as complete
        if (index === mockLogs.length - 1) {
          setTimeout(() => {
            setIsNegotiating(false);
            setNegotiationComplete(true);
            showToast('🎉 تم إتمام الصفقة بنجاح وترسية العقد على مصنع البُن الذهبي!');
          }, 600);
        }
      }, (index + 1) * 750);

      timersRef.current.push(timer);
    });
  }, [isNegotiating, showToast]);

  // Cart Handlers
  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.itemId === item.itemId);
      if (exists) {
        return prev.map((i) =>
          i.itemId === item.itemId ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
    showToast(`تمت إضافة "${item.nameAr}" إلى سلة التكتلات الذكية!`);
  }, [showToast]);

  const removeFromCart = useCallback((cartId: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== cartId));
    showToast('تمت إزالة الصنف من السلة');
  }, [showToast]);

  const updateCartQty = useCallback((cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.id === cartId) {
            const newQty = Math.max(1, i.quantity + delta);
            return { ...i, quantity: newQty };
          }
          return i;
        })
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // P2P Handlers
  const createP2pRequest = useCallback(
    (req: Omit<P2PExchangeRequest, 'id' | 'timestamp' | 'status'>) => {
      const newReq: P2PExchangeRequest = {
        ...req,
        id: `p2p-${Date.now()}`,
        timestamp: 'الآن',
        status: 'pending',
      };
      setP2pRequests((prev) => [newReq, ...prev]);
      showToast('تم إرسال طلب الاستعارة الطارئ لمقاهي الحي المحيطة (SOS)!');
    },
    [showToast]
  );

  const acceptP2pRequest = useCallback(
    (id: string) => {
      setP2pRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'accepted' as const } : r))
      );
      showToast('تم قبول طلب الجار وتجهيز الشحنة للإرسال الفوري 🛵');
    },
    [showToast]
  );

  // Delivery Stops Handlers
  const confirmStopDelivery = useCallback(
    (stopId: string) => {
      setDeliveryStops((prev) =>
        prev.map((s) => (s.id === stopId ? { ...s, status: 'delivered' as const } : s))
      );
      showToast('تم تأكيد استلام الشحنة وتوثيق الفحص الأولي للجودة بنجاح ✓');
    },
    [showToast]
  );

  // Flash Deals Join Handler
  const joinFlashDeal = useCallback(
    (dealId: string) => {
      const deal = flashDeals.find((d) => d.id === dealId);
      if (deal) {
        setFlashDeals((prev) =>
          prev.map((d) =>
            d.id === dealId
              ? {
                  ...d,
                  remainingQty: Math.max(0, d.remainingQty - 15),
                  progressPercent: Math.min(100, d.progressPercent + 8),
                }
              : d
          )
        );
        showToast(`انضممت بنجاح لصفقة "${deal.titleAr}" وتم حجز حصتك بخصم ${deal.nextDiscount}٪!`);
      }
    },
    [flashDeals, showToast]
  );

  const value: AppState = {
    theme,
    toggleTheme,
    activeModule,
    setActiveModule,
    inventoryItems,
    clusterData,
    cafeNodes,
    supplierOffers,
    negotiationLogs,
    invoiceSplits,
    isNegotiating,
    negotiationComplete,
    userCafeJoined,
    joinCluster,
    startNegotiation,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    transactionRecords,
    p2pRequests,
    createP2pRequest,
    acceptP2pRequest,
    deliveryStops,
    confirmStopDelivery,
    flashDeals,
    joinFlashDeal,
    toastMessage,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppState {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
