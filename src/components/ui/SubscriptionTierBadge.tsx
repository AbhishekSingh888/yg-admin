import { useSubscriptionTheme, SubscriptionTier } from "../../context/SubscriptionThemeContext";

const TIER_ICONS: Record<SubscriptionTier, string> = {
  free:     "/images/lms/welcome/free.png",
  basic:    "/images/lms/welcome/basic.png",
  standard: "/images/lms/welcome/standard.png",
  premium:  "/images/lms/welcome/premium.png",
  elite:    "/images/lms/welcome/elite.png",
};

const SIZE = {
  sm: { badge: "text-xs px-2 py-0.5 gap-1",     icon: "w-3 h-3" },
  md: { badge: "text-sm px-3 py-1 gap-1.5",      icon: "w-4 h-4" },
  lg: { badge: "text-base px-4 py-1.5 gap-2",    icon: "w-5 h-5" },
} as const;

interface SubscriptionTierBadgeProps {
  showLabel?: boolean;
  size?: keyof typeof SIZE;
  className?: string;
}

export default function SubscriptionTierBadge({
  showLabel = true,
  size = "md",
  className = "",
}: SubscriptionTierBadgeProps) {
  const { currentTier, currentPalette } = useSubscriptionTheme();
  const { badge, icon } = SIZE[size];

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border transition-colors duration-300 ${badge} ${className}`}
      style={{
        backgroundColor: currentPalette.brand300 + "22", // ~13% opacity tint
        borderColor: currentPalette.brand300,
        color: currentPalette.brand700,
      }}
    >
      <img
        src={TIER_ICONS[currentTier]}
        alt={currentTier}
        className={`${icon} object-contain`}
      />
      {showLabel && <span>Subscription : {currentPalette.label}</span>}
    </span>
  );
}