import { useState, useMemo } from 'react';
import {
  Network,
  MapPin,
  Users,
  Target,
  TrendingUp,
  Zap,
  Coffee,
  Star,
  CheckCircle2,
  Circle,
  ArrowLeft,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { DiscountTier } from '../../types';

export default function ClusteringModule() {
  const { cafeNodes, clusterData, joinCluster, userCafeJoined, setActiveModule } = useAppStore();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const progressPercent = useMemo(
    () => Math.min((clusterData.currentVolume / clusterData.targetVolume) * 100, 100),
    [clusterData.currentVolume, clusterData.targetVolume]
  );

  const joinedCount = useMemo(
    () => cafeNodes.filter((c) => c.joinedCluster).length,
    [cafeNodes]
  );

  // Radial layout for cafe nodes around center
  const nodePositions = useMemo(() => {
    const cx = 300, cy = 250;
    const radius = 180;
    return cafeNodes.map((cafe, i) => {
      const angle = (2 * Math.PI * i) / cafeNodes.length - Math.PI / 2;
      const jitterR = radius + (i % 3 === 0 ? -20 : i % 3 === 1 ? 15 : 0);
      return {
        ...cafe,
        x: cx + jitterR * Math.cos(angle),
        y: cy + jitterR * Math.sin(angle),
      };
    });
  }, [cafeNodes]);

  const cx = 300, cy = 250;

  function getTierStatus(tier: DiscountTier): 'reached' | 'current' | 'future' {
    if (clusterData.currentVolume >= tier.minVolume) {
      const nextTier = clusterData.discountTiers.find(
        (t) => t.minVolume > tier.minVolume && clusterData.currentVolume < t.minVolume
      );
      if (!nextTier && tier === clusterData.discountTiers.filter((t) => clusterData.currentVolume >= t.minVolume).pop()) {
        return 'current';
      }
      return 'reached';
    }
    const prevReached = clusterData.discountTiers
      .filter((t) => t.minVolume < tier.minVolume)
      .every((t) => clusterData.currentVolume >= t.minVolume);
    if (prevReached) {
      const unreached = clusterData.discountTiers.filter((t) => clusterData.currentVolume < t.minVolume);
      if (unreached.length > 0 && unreached[0].minVolume === tier.minVolume) return 'current';
    }
    return 'future';
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Network className="w-5 h-5" />
            </div>
            خريطة التجميع الذكي للطلبات
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 mr-13 text-sm">
            تجميع طلبات المقاهي المجاورة جغرافياً للشراء بأسعار الجملة
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
          <MapPin className="w-4 h-4 text-emerald-500" />
          حي العليا، الرياض 🇸🇦
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: Cluster Visualization (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Network className="w-5 h-5 text-emerald-500" />
            شبكة المقاهي المجاورة في الحي
            <span className="text-xs bg-emerald-100 dark:bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 rounded-full mr-2 font-bold">
              {joinedCount} من {cafeNodes.length} مقهى منضم
            </span>
          </h2>

          <div className="relative" dir="ltr">
            <svg viewBox="0 0 600 500" className="w-full h-auto">
              {/* Background grid */}
              <defs>
                <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Center glow */}
              <circle cx={cx} cy={cy} r="90" fill="url(#centerGlow)" />

              {/* Connection lines */}
              {nodePositions.map((node) => (
                <line
                  key={`line-${node.id}`}
                  x1={cx}
                  y1={cy}
                  x2={node.x}
                  y2={node.y}
                  stroke={node.joinedCluster ? '#059669' : '#475569'}
                  strokeWidth={node.joinedCluster ? 2 : 1}
                  strokeDasharray={node.joinedCluster ? 'none' : '6 4'}
                  opacity={node.joinedCluster ? 0.6 : 0.3}
                  className="transition-all duration-500"
                />
              ))}

              {/* Animated data flow on joined lines */}
              {nodePositions
                .filter((n) => n.joinedCluster)
                .map((node, i) => (
                  <circle key={`flow-${node.id}`} r="3" fill="#34d399" opacity="0.8">
                    <animateMotion
                      dur={`${2 + i * 0.3}s`}
                      repeatCount="indefinite"
                      path={`M${node.x},${node.y} L${cx},${cy}`}
                    />
                  </circle>
                ))}

              {/* Center hub */}
              <g filter="url(#glow)">
                <circle cx={cx} cy={cy} r="32" fill="#064E3B" stroke="#059669" strokeWidth="3">
                  <animate
                    attributeName="r"
                    values="30;34;30"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x={cx} y={cy - 6} textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">
                  مركز
                </text>
                <text x={cx} y={cy + 8} textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">
                  التجميع
                </text>
              </g>

              {/* Cafe nodes */}
              {nodePositions.map((node) => {
                const isUserCafe = node.id === 'cafe-001' || node.id === 'cafe-1';
                const isHovered = hoveredNode === node.id;
                const r = isHovered ? 26 : 22;
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Hover glow */}
                    {isHovered && (
                      <circle cx={node.x} cy={node.y} r="36" fill="url(#nodeGlow)" />
                    )}

                    {/* User cafe gold ring */}
                    {isUserCafe && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={r + 5}
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="2.5"
                        strokeDasharray="4 2"
                        opacity="0.8"
                      >
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from={`0 ${node.x} ${node.y}`}
                          to={`360 ${node.x} ${node.y}`}
                          dur="10s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}

                    {/* Node circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r}
                      fill={node.joinedCluster ? '#064E3B' : '#1E293B'}
                      stroke={
                        isUserCafe
                          ? '#D97706'
                          : node.joinedCluster
                          ? '#059669'
                          : '#475569'
                      }
                      strokeWidth={isUserCafe ? 2.5 : 2}
                      className="transition-all duration-300"
                    />

                    {/* Volume text */}
                    <text
                      x={node.x}
                      y={node.y - 4}
                      textAnchor="middle"
                      fill={node.joinedCluster ? '#34d399' : '#94a3b8'}
                      fontSize="9"
                      fontWeight="bold"
                    >
                      {node.orderVolume} كجم
                    </text>

                    {/* Joined indicator */}
                    {node.joinedCluster && (
                      <text
                        x={node.x}
                        y={node.y + 9}
                        textAnchor="middle"
                        fill="#34d399"
                        fontSize="8"
                      >
                        ✓
                      </text>
                    )}

                    {/* Name label */}
                    <text
                      x={node.x}
                      y={node.y + (isHovered ? 38 : 34)}
                      textAnchor="middle"
                      fill={isHovered ? '#f1f5f9' : '#94a3b8'}
                      fontSize="9"
                      className="transition-all duration-300"
                    >
                      {node.nameAr}
                    </text>

                    {/* Hover tooltip */}
                    {isHovered && (
                      <g>
                        <rect
                          x={node.x - 70}
                          y={node.y - 70}
                          width="140"
                          height="38"
                          rx="8"
                          fill="#0F172A"
                          stroke="#334155"
                          strokeWidth="1"
                          opacity="0.95"
                        />
                        <text
                          x={node.x}
                          y={node.y - 54}
                          textAnchor="middle"
                          fill="#f1f5f9"
                          fontSize="10"
                          fontWeight="bold"
                        >
                          {node.nameAr}
                        </text>
                        <text
                          x={node.x}
                          y={node.y - 40}
                          textAnchor="middle"
                          fill="#94a3b8"
                          fontSize="9"
                        >
                          {node.distanceKm} كم • تقييم {node.rating} ⭐
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Legend */}
              <g transform="translate(20, 460)">
                <circle cx="8" cy="0" r="6" fill="#064E3B" stroke="#059669" strokeWidth="1.5" />
                <text x="20" y="4" fill="#94a3b8" fontSize="10">
                  مقهى مشارك
                </text>
                <circle cx="110" cy="0" r="6" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
                <text x="122" y="4" fill="#94a3b8" fontSize="10">
                  لم ينضم بعد
                </text>
                <circle cx="210" cy="0" r="6" fill="none" stroke="#D97706" strokeWidth="2" />
                <text x="222" y="4" fill="#D97706" fontSize="10">
                  مقهاك
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* RIGHT: Stats & Actions (1 col) */}
        <div className="space-y-5">
          {/* Cluster Progress Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              تقدم حزمة الشراء الجماعي
            </h3>
            <div className="text-center mb-4">
              <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                <span className="text-emerald-600 dark:text-emerald-400">{clusterData.currentVolume}</span>
                <span className="text-slate-400 text-lg mx-1">/</span>
                <span className="text-slate-600 dark:text-slate-300">{clusterData.targetVolume}</span>
                <span className="text-xs text-slate-400 mr-1">{clusterData.unit}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">{clusterData.itemNameAr}</p>
            </div>

            {/* Progress bar */}
            <div className="relative h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full rounded-full bg-gradient-to-l from-emerald-500 to-teal-500 transition-all duration-1000 ease-out relative"
                style={{ width: `${progressPercent}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-l from-white/30 to-transparent animate-pulse" />
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center font-bold">
              {progressPercent.toFixed(0)}٪ من الحد الأدنى للجملة
            </p>
          </div>

          {/* Discount Tiers */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              مستويات الخصم المفتوحة
            </h3>
            <div className="space-y-2.5">
              {clusterData.discountTiers.map((tier, i) => {
                const status = getTierStatus(tier);
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl transition-all duration-300 ${
                      status === 'current'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 ring-1 ring-emerald-500/20'
                        : status === 'reached'
                        ? 'bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800'
                        : 'bg-slate-50/50 dark:bg-slate-800/20 opacity-60'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {status === 'reached' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : status === 'current' ? (
                        <Zap className="w-5 h-5 text-amber-500 animate-pulse" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{tier.label}</p>
                      <p className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                        {tier.minVolume} {clusterData.unit}+
                      </p>
                    </div>
                    <div
                      className={`text-base font-black ${
                        status === 'current'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : status === 'reached'
                          ? 'text-emerald-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {tier.discount}٪
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Joined Cafes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-500" />
              المقاهي المشاركة
            </h3>
            <p className="text-lg font-bold text-slate-900 dark:text-white mb-3">
              <span className="text-emerald-600 dark:text-emerald-400 font-black">{clusterData.joinedCafes}</span>
              <span className="text-slate-400 text-xs"> من </span>
              <span className="text-slate-700 dark:text-slate-200">{clusterData.totalCafes}</span>
              <span className="text-slate-400 text-xs"> مقاهي بالحي</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {cafeNodes.map((cafe) => (
                <div
                  key={cafe.id}
                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs transition-all duration-300 ${
                    cafe.joinedCluster
                      ? cafe.id === 'cafe-001' || cafe.id === 'cafe-1'
                        ? 'bg-amber-100 dark:bg-amber-600/30 border border-amber-500 text-amber-700 dark:text-amber-300 ring-2 ring-amber-500/40 shadow-sm'
                        : 'bg-emerald-100 dark:bg-emerald-600/30 border border-emerald-400 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400'
                  }`}
                  title={cafe.nameAr}
                >
                  <Coffee className="w-3.5 h-3.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Join Action */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            {!userCafeJoined ? (
              <button
                onClick={joinCluster}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-500 text-white font-bold text-sm hover:from-emerald-500 hover:to-teal-400 transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.98] shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                انضم للحزمة الآن (+٣٥ كجم)
              </button>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-3 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>تم الانضمام بنجاح وتم تفعيل الخصم الذهبي!</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-3 space-y-1.5 text-xs">
                  <p className="text-slate-600 dark:text-slate-300">
                    <Coffee className="w-3.5 h-3.5 inline ml-1 text-amber-500" />
                    حصتك: ٣٥ كجم من {clusterData.itemNameAr}
                  </p>
                  <p className="text-emerald-600 dark:text-emerald-400 font-bold">
                    <Star className="w-3.5 h-3.5 inline ml-1" />
                    التوفير المتوقع لمقهاك: ~٦٣٠ ريال
                  </p>
                </div>
                <button
                  onClick={() => setActiveModule('negotiation')}
                  className="w-full py-3 px-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold text-xs hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  الانتقال لغرفة التفاوض الآلي
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
