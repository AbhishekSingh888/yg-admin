import { useSubscriptionTheme, SubscriptionTier } from "../../context/SubscriptionThemeContext";

const TIER_ICONS: Record<SubscriptionTier, string> = {
    free: "/images/lms/welcome/free.png",
    basic: "/images/lms/welcome/basic.png",
    standard: "/images/lms/welcome/standard.png",
    premium: "/images/lms/welcome/premium.png",
    elite: "/images/lms/welcome/elite.png",
};

const TIER_GLOW_CLASSES: Record<SubscriptionTier, string> = {
    free: "from-gray-400/20 to-gray-500/10",
    basic: "from-red-400/20 to-red-500/10",
    standard: "from-blue-400/20 to-blue-500/10",
    premium: "from-purple-400/20 to-purple-500/10",
    elite: "from-amber-400/20 to-yellow-500/10",
};

interface SubscriptionTierBadgeProps {
    showLabel?: boolean;
    size?: "sm" | "md" | "lg";
    className?: string;
}

export default function SubscriptionTierBadge({
    showLabel = true,
    size = "md",
    className = "",
}: SubscriptionTierBadgeProps) {
    const { currentTier, currentPalette } = useSubscriptionTheme();

    const sizeClasses = {
        sm: "text-xs px-2 py-0.5 gap-1",
        md: "text-sm px-3 py-1 gap-1.5",
        lg: "text-base px-4 py-1.5 gap-2",
    };

    return (
        <span
            className={`inline-flex items-center font-semibold rounded-full bg-linear-to-r ${TIER_GLOW_CLASSES[currentTier]} backdrop-blur-sm border transition-all duration-500 ${sizeClasses[size]} ${className}`}
            style={{
                borderColor: currentPalette.brand300,
                color: currentPalette.brand700,
            }}
        >
            <img
                src={TIER_ICONS[currentTier]}
                alt=""
                className={`${size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5"} object-contain`}
            />
            {showLabel && (
                <span>{currentPalette.label}</span>
            )}
        </span>
    );
}
