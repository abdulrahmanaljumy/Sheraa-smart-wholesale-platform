export interface InventoryItem {
  id: string;
  nameAr: string;
  nameEn: string;
  currentStock: number;
  unit: string;
  dailyUsage: number;
  reorderPoint: number;
  daysUntilStockout: number;
  category: 'coffee' | 'dairy' | 'packaging' | 'sweetener';
  icon: string;
}

export interface DemandForecast {
  itemId: string;
  predictedStockoutDate: string;
  confidence: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  weeklyForecast: { day: string; predicted: number; actual?: number }[];
}

export interface CafeNode {
  id: string;
  nameAr: string;
  lat: number;
  lng: number;
  distanceKm: number;
  orderVolume: number;
  joinedCluster: boolean;
  rating: number;
}

export interface ClusterData {
  clusterId: string;
  nameAr: string;
  neighborhood: string;
  totalCafes: number;
  joinedCafes: number;
  currentVolume: number;
  targetVolume: number;
  unit: string;
  discountTiers: DiscountTier[];
  currentDiscount: number;
  itemNameAr: string;
}

export interface DiscountTier {
  minVolume: number;
  discount: number;
  label: string;
}

export interface SupplierOffer {
  id: string;
  supplierNameAr: string;
  supplierNameEn: string;
  unitPrice: number;
  currency: string;
  deliveryDays: number;
  paymentTerms: string;
  paymentTermsAr: string;
  minOrderKg: number;
  rating: number;
  isWinner: boolean;
  totalPrice: number;
  savings: number;
  savingsPercent: number;
}

export interface NegotiationLog {
  id: string;
  timestamp: string;
  agentAction: string;
  agentActionAr: string;
  supplierResponse?: string;
  supplierResponseAr?: string;
  type: 'info' | 'offer' | 'counter' | 'accept' | 'reject' | 'final';
  supplier?: string;
}

export interface InvoiceSplit {
  cafeId: string;
  cafeNameAr: string;
  orderVolume: number;
  unitPrice: number;
  totalCost: number;
  savings: number;
  deliveryDate: string;
}

export interface CartItem {
  id: string;
  itemId: string;
  nameAr: string;
  category: 'coffee' | 'dairy' | 'packaging' | 'sweetener';
  quantity: number;
  unit: string;
  unitPriceOriginal: number;
  unitPriceDiscounted: number;
  clusterProgress: number; // percentage (e.g., 84)
  targetVolume: number;
  currentVolume: number;
  discountPercent: number;
  neighborhood: string;
}

export interface TransactionRecord {
  id: string;
  invoiceNo: string;
  date: string;
  clusterNameAr: string;
  itemNameAr: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalAmount: number;
  savingsAmount: number;
  savingsPercent: number;
  status: 'completed' | 'in_delivery' | 'escrow_held';
  supplierNameAr: string;
  paymentMethod: string;
}

export interface P2PExchangeRequest {
  id: string;
  fromCafeNameAr: string;
  toCafeNameAr?: string;
  itemNameAr: string;
  quantity: number;
  unit: string;
  distanceKm: number;
  urgency: 'high' | 'medium' | 'normal';
  status: 'pending' | 'accepted' | 'delivered';
  timestamp: string;
  proposedPricePerUnit: number;
}

export interface DeliveryStop {
  id: string;
  cafeNameAr: string;
  addressAr: string;
  quantity: number;
  unit: string;
  estimatedTime: string;
  status: 'delivered' | 'en_route' | 'pending';
  distanceFromPreviousKm: number;
  contactPhone: string;
}

export interface FlashDeal {
  id: string;
  titleAr: string;
  itemAr: string;
  category: 'coffee' | 'dairy' | 'packaging' | 'sweetener';
  remainingQty: number;
  unit: string;
  currentDiscount: number;
  nextDiscount: number;
  expiresInMinutes: number;
  clusterId: string;
  progressPercent: number;
}

export type ActiveModule =
  | 'dashboard'
  | 'clustering'
  | 'negotiation'
  | 'cart'
  | 'ledger'
  | 'swap'
  | 'fleet';
