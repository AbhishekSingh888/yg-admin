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
        brand25: "#f8f9fa",
        brand50: "#f1f3f5",
        brand100: "#dee2e6",
        brand200: "#ced4da",
        brand300: "#adb5bd",
        brand400: "#868e96",
        brand500: "#6b7280",
        brand600: "#5a6270",
        brand700: "#495057",
        brand800: "#3d4450",
        brand900: "#343a40",
        brand950: "#1a1d21",
    },
    basic: {
        label: "Basic",
        brand25: "#fcf5f6",
        brand50: "#faebeb",
        brand100: "#f3d1d1",
        brand200: "#e8abab",
        brand300: "#d87d7d",
        brand400: "#c65656",
        brand500: "#ad3333",
        brand600: "#8f2626",
        brand700: "#752020",
        brand800: "#611e1e",
        brand900: "#521c1c",
        brand950: "#2b0b0b",
    },
    standard: {
        label: "Standard",
        brand25: "#f0f7ff",
        brand50: "#e0efff",
        brand100: "#b8d9ff",
        brand200: "#85beff",
        brand300: "#529dff",
        brand400: "#2b7fff",
        brand500: "#1366e8",
        brand600: "#0d52c4",
        brand700: "#0a42a0",
        brand800: "#0b3880",
        brand900: "#0d3066",
        brand950: "#081b3a",
    },
    premium: {
        label: "Premium",
        brand25: "#faf5ff",
        brand50: "#f3e8ff",
        brand100: "#e9d5ff",
        brand200: "#d8b4fe",
        brand300: "#c084fc",
        brand400: "#a855f7",
        brand500: "#9333ea",
        brand600: "#7e22ce",
        brand700: "#6b21a8",
        brand800: "#581c87",
        brand900: "#4a1d6e",
        brand950: "#2a0e42",
    },
    elite: {
        label: "Elite",
        brand25: "#fffef5",
        brand50: "#fffce8",
        brand100: "#fff7c2",
        brand200: "#ffee85",
        brand300: "#ffe047",
        brand400: "#ffd014",
        brand500: "#e8b400",
        brand600: "#c48d00",
        brand700: "#9c6602",
        brand800: "#81500a",
        brand900: "#6d420e",
        brand950: "#402204",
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
    const [tierOverride, setTierOverride] = useState<SubscriptionTier | null>('premium');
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
