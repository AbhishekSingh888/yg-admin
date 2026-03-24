import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { apiService, SubscriptionItem } from "../services/yogkulam.api";


export type SubscriptionTier = "free" | "basic" | "standard" | "premium" | "elite";

export interface TierColorPalette {
    label: string;
    brand25: string;
    brand50: string;
    brand100: string;
    brand200: string;
    brand300: string;
    brand400: string;
    brand500: string;
    brand600: string;
    brand700: string;
    brand800: string;
    brand900: string;
    brand950: string;
}

const TIER_PALETTES: Record<SubscriptionTier, TierColorPalette> = {
    free: {
        label: "Free",
        brand25: "#faf9f7",
        brand50: "#f5f3ef",
        brand100: "#e8e4dd",
        brand200: "#d4cfc6",
        brand300: "#b0a99e",
        brand400: "#8c8479",
        brand500: "#716961",
        brand600: "#5a544d",
        brand700: "#44403a",
        brand800: "#322f2b",
        brand900: "#252220",
        brand950: "#121110",
    },
    basic: {
        label: "Basic",
        brand25: "#fff5f5",
        brand50: "#fee7e7",
        brand100: "#fcc8c8",
        brand200: "#f79e9e",
        brand300: "#f06767",
        brand400: "#e43d3d",
        brand500: "#c0444a",
        brand600: "#9c2f34",
        brand700: "#7d2427",
        brand800: "#641c1f",
        brand900: "#511619",
        brand950: "#2a0a0b",
    },
    standard: {
        label: "Standard",
        brand25: "#f0f6ff",
        brand50: "#deeaff",
        brand100: "#b8d0ff",
        brand200: "#88b0fc",
        brand300: "#5289f5",
        brand400: "#2e6bea",
        brand500: "#1a5cbf",
        brand600: "#124898",
        brand700: "#0e3878",
        brand800: "#0a2c60",
        brand900: "#08234d",
        brand950: "#04112a",
    },
    premium: {
        label: "Premium",
        brand25: "#f7f3ff",
        brand50: "#ede5ff",
        brand100: "#d8c8ff",
        brand200: "#bba0ff",
        brand300: "#9870f7",
        brand400: "#7c4ef3",
        brand500: "#6930d4",
        brand600: "#5422b0",
        brand700: "#43198e",
        brand800: "#351272",
        brand900: "#290e5a",
        brand950: "#14062e",
    },
    elite: {
        label: "Elite",
        brand25: "#fffdf0",
        brand50: "#fff9d6",
        brand100: "#fef0a0",
        brand200: "#fce06a",
        brand300: "#f5c832",
        brand400: "#e6a800",
        brand500: "#bf8500",
        brand600: "#92650a",
        brand700: "#72490a",
        brand800: "#5a3709",
        brand900: "#472b07",
        brand950: "#231403",
    },
};
const TIER_ORDER: SubscriptionTier[] = ["free", "basic", "standard", "premium", "elite"];

const SUBSCRIPTION_NAME_TO_TIER: Record<string, SubscriptionTier> = {
    free: "free",
    trial: "free",
    basic: "basic",
    starter: "basic",
    standard: "standard",
    professional: "standard",
    pro: "standard",
    premium: "premium",
    gold: "premium",
    elite: "elite",
    platinum: "elite",
    diamond: "elite",
    vip: "elite",
    video: "basic",
    "live class": "standard",
    "live classes": "standard",
    offline: "basic",
    online: "basic",
};

function resolveTier(sub: SubscriptionItem): SubscriptionTier {
    const nameLC = (sub.subscription_name || "").toLowerCase();
    const typeLC = (sub.course_type || "").toLowerCase();

    for (const [keyword, tier] of Object.entries(SUBSCRIPTION_NAME_TO_TIER)) {
        if (nameLC.includes(keyword)) return tier;
    }

    for (const [keyword, tier] of Object.entries(SUBSCRIPTION_NAME_TO_TIER)) {
        if (typeLC.includes(keyword)) return tier;
    }

    const totalAmount = parseFloat(sub.total_amount || "0");
    if (totalAmount >= 50000) return "elite";
    if (totalAmount >= 25000) return "premium";
    if (totalAmount >= 10000) return "standard";
    if (totalAmount > 0) return "basic";

    return "free";
}

function getHighestTier(subscriptions: SubscriptionItem[]): SubscriptionTier {
    const activeSubscriptions = subscriptions.filter(
        (s) => s.subscription_status?.toLowerCase() === "active"
    );

    if (activeSubscriptions.length === 0) {
        if (subscriptions.length === 0) return "free";
    }

    const pool = activeSubscriptions.length > 0 ? activeSubscriptions : subscriptions;

    let highestIndex = 0;
    for (const sub of pool) {
        const tier = resolveTier(sub);
        const tierIndex = TIER_ORDER.indexOf(tier);
        if (tierIndex > highestIndex) {
            highestIndex = tierIndex;
        }
    }

    return TIER_ORDER[highestIndex];
}

function applyPaletteToDOM(palette: TierColorPalette) {
    const root = document.documentElement;
    root.style.setProperty("--color-brand-25", palette.brand25);
    root.style.setProperty("--color-brand-50", palette.brand50);
    root.style.setProperty("--color-brand-100", palette.brand100);
    root.style.setProperty("--color-brand-200", palette.brand200);
    root.style.setProperty("--color-brand-300", palette.brand300);
    root.style.setProperty("--color-brand-400", palette.brand400);
    root.style.setProperty("--color-brand-500", palette.brand500);
    root.style.setProperty("--color-brand-600", palette.brand600);
    root.style.setProperty("--color-brand-700", palette.brand700);
    root.style.setProperty("--color-brand-800", palette.brand800);
    root.style.setProperty("--color-brand-900", palette.brand900);
    root.style.setProperty("--color-brand-950", palette.brand950);
}

function clearPaletteFromDOM() {
    const root = document.documentElement;
    const props = [
        "--color-brand-25", "--color-brand-50", "--color-brand-100", "--color-brand-200",
        "--color-brand-300", "--color-brand-400", "--color-brand-500", "--color-brand-600",
        "--color-brand-700", "--color-brand-800", "--color-brand-900", "--color-brand-950",
    ];
    props.forEach((prop) => root.style.removeProperty(prop));
}


interface SubscriptionThemeContextType {
    currentTier: SubscriptionTier;
    currentPalette: TierColorPalette;
    allTiers: typeof TIER_PALETTES;
    tierOrder: typeof TIER_ORDER;
    isLoading: boolean;
    setTierOverride: (tier: SubscriptionTier | null) => void;
}

const SubscriptionThemeContext = createContext<SubscriptionThemeContextType | undefined>(undefined);

export const SubscriptionThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [detectedTier, setDetectedTier] = useState<SubscriptionTier>("basic");
    const [tierOverride, setTierOverride] = useState<SubscriptionTier | null>('basic');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        const fetchAndDeterminate = async () => {
            try {
                const res = await apiService.getSubscriptions();
                if (!cancelled && res.success && res.data) {
                    const resolvedTier = getHighestTier(res.data);
                    setDetectedTier(resolvedTier);
                }
            } catch {
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };

        fetchAndDeterminate();
        return () => { cancelled = true; };
    }, []);

    const currentTier = tierOverride ?? detectedTier;
    const currentPalette = TIER_PALETTES[currentTier];

    useEffect(() => {
        if (currentTier === "basic") {
            clearPaletteFromDOM();
        } else {
            applyPaletteToDOM(currentPalette);
        }

        localStorage.setItem("subscription-tier", currentTier);

        return () => {
            clearPaletteFromDOM();
        };
    }, [currentTier, currentPalette]);

    const value = useMemo<SubscriptionThemeContextType>(() => ({
        currentTier,
        currentPalette,
        allTiers: TIER_PALETTES,
        tierOrder: TIER_ORDER,
        isLoading,
        setTierOverride,
    }), [currentTier, currentPalette, isLoading]);

    return (
        <SubscriptionThemeContext.Provider value={value}>
            {children}
        </SubscriptionThemeContext.Provider>
    );
};

export const useSubscriptionTheme = () => {
    const context = useContext(SubscriptionThemeContext);
    if (context === undefined) {
        throw new Error("useSubscriptionTheme must be used within a SubscriptionThemeProvider");
    }
    return context;
};

export { TIER_PALETTES, TIER_ORDER };
