import { useEffect, useState } from "react";
import { apiService, ProfileData } from "../../services/yogkulam.api";
import { useSubscriptionTheme, SubscriptionTier } from "../../context/SubscriptionThemeContext";
import SubscriptionTierBadge from "../ui/SubscriptionTierBadge";

interface TierVisual {
    greeting: string;
    subtitle: string;
    icon: string;
    orbs: { color: string; size: string; position: string; blur: string; opacity: string }[];
    borderStyle: string;
}

const TIER_VISUALS: Record<SubscriptionTier, TierVisual> = {
    free: {
        greeting: "Welcome",
        subtitle: "Start exploring courses and begin your learning journey.",
        icon: "/images/lms/welcome/free.png",
        orbs: [
            { color: "bg-gray-400", size: "w-40 h-40", position: "top-[-10%] right-[-10%]", blur: "blur-3xl", opacity: "opacity-[0.08]" },
            { color: "bg-gray-300", size: "w-32 h-32", position: "bottom-[-5%] left-[-5%]", blur: "blur-2xl", opacity: "opacity-[0.05]" },
        ],
        borderStyle: "border-gray-200/50 dark:border-gray-800/50",
    },
    basic: {
        greeting: "Welcome back",
        subtitle: "Track your progress, join live classes, and continue learning today.",
        icon: "/images/lms/welcome/basic.png",
        orbs: [
            { color: "bg-brand-400", size: "w-48 h-48", position: "top-[-20%] right-[-10%]", blur: "blur-3xl", opacity: "opacity-15" },
            { color: "bg-red-400", size: "w-40 h-40", position: "bottom-[-10%] left-[10%]", blur: "blur-3xl", opacity: "opacity-10" },
            { color: "bg-brand-200", size: "w-24 h-24", position: "top-[20%] left-[-5%]", blur: "blur-2xl", opacity: "opacity-[0.08]" },
        ],
        borderStyle: "border-brand-200/60 dark:border-brand-900/40",
    },
    standard: {
        greeting: "Welcome back",
        subtitle: "Your Standard plan unlocks advanced courses and priority support.",
        icon: "/images/lms/welcome/standard.png",
        orbs: [
            { color: "bg-blue-500", size: "w-56 h-56", position: "top-[-20%] right-[-5%]", blur: "blur-[80px]", opacity: "opacity-[0.15]" },
            { color: "bg-cyan-400", size: "w-48 h-48", position: "bottom-[-10%] left-[5%]", blur: "blur-[60px]", opacity: "opacity-[0.12]" },
            { color: "bg-brand-400", size: "w-32 h-32", position: "top-[10%] left-[20%]", blur: "blur-3xl", opacity: "opacity-[0.08]" },
            { color: "bg-blue-300", size: "w-24 h-24", position: "bottom-[20%] right-[15%]", blur: "blur-2xl", opacity: "opacity-[0.06]" },
        ],
        borderStyle: "border-blue-200/60 dark:border-blue-800/50",
    },
    premium: {
        greeting: "Welcome back",
        subtitle: "Your Premium membership gives you full access to all courses & exclusive content.",
        icon: "/images/lms/welcome/premium.png",
        orbs: [
            { color: "bg-purple-600", size: "w-64 h-64", position: "top-[-25%] right-[-10%]", blur: "blur-[100px]", opacity: "opacity-[0.18]" },
            { color: "bg-violet-500", size: "w-56 h-56", position: "bottom-[-15%] left-[0%]", blur: "blur-[80px]", opacity: "opacity-[0.14]" },
            { color: "bg-pink-500", size: "w-40 h-40", position: "top-[15%] left-[25%]", blur: "blur-[60px]", opacity: "opacity-[0.1]" },
            { color: "bg-brand-400", size: "w-32 h-32", position: "bottom-[25%] right-[20%]", blur: "blur-3xl", opacity: "opacity-[0.08]" },
            { color: "bg-indigo-400", size: "w-24 h-24", position: "top-[40%] right-[10%]", blur: "blur-2xl", opacity: "opacity-[0.06]" },
        ],
        borderStyle: "border-purple-200/60 dark:border-purple-800/50",
    },
    elite: {
        greeting: "Welcome back",
        subtitle: "Your Elite membership — unlimited access, personal mentoring & VIP priority.",
        icon: "/images/lms/welcome/elite.png",
        orbs: [
            { color: "bg-amber-400", size: "w-72 h-72", position: "top-[-30%] right-[-10%]", blur: "blur-[120px]", opacity: "opacity-[0.2]" },
            { color: "bg-yellow-400", size: "w-64 h-64", position: "bottom-[-20%] left-[-5%]", blur: "blur-[100px]", opacity: "opacity-[0.16]" },
            { color: "bg-orange-500", size: "w-48 h-48", position: "top-[10%] left-[30%]", blur: "blur-[80px]", opacity: "opacity-[0.12]" },
            { color: "bg-brand-500", size: "w-40 h-40", position: "bottom-[30%] right-[25%]", blur: "blur-[60px]", opacity: "opacity-[0.1]" },
            { color: "bg-rose-400", size: "w-32 h-32", position: "top-[50%] left-[15%]", blur: "blur-3xl", opacity: "opacity-[0.08]" },
            { color: "bg-amber-300", size: "w-24 h-24", position: "bottom-[10%] left-[40%]", blur: "blur-2xl", opacity: "opacity-[0.06]" },
        ],
        borderStyle: "border-amber-200/60 dark:border-amber-800/60",
    },
};


export default function WelcomeBanner() {
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { currentTier, currentPalette } = useSubscriptionTheme();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await apiService.getProfile();
                if (res.success) {
                    setProfile(res.data);
                }
            } catch (err) {
                console.error("Failed to fetch profile for welcome banner", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (isLoading) {
        return (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 animate-pulse">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0"></div>
                    <div className="flex-1">
                        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
        );
    }

    const studentName = profile?.student_name || profile?.first_name || "Student";
    const visual = TIER_VISUALS[currentTier];

    return (
        <div
            className={`rounded-2xl border ${visual.borderStyle} p-6 md:p-10 relative overflow-hidden transition-all duration-700 shadow-sm hover:shadow-md backdrop-blur-md`}
            style={{
                background: `
                    radial-gradient(at 0% 0%, ${currentPalette.brand100}aa 0%, transparent 50%),
                    radial-gradient(at 100% 0%, ${currentPalette.brand50}aa 0%, transparent 40%),
                    radial-gradient(at 100% 100%, ${currentPalette.brand100}aa 0%, transparent 50%),
                    radial-gradient(at 0% 100%, ${currentPalette.brand50}aa 0%, transparent 40%),
                    rgba(255, 255, 255, 0.7)
                `,
            }}
        >
            <div
                className="absolute inset-0 hidden dark:block transition-all duration-700"
                style={{
                    background: `
                        radial-gradient(at 0% 0%, ${currentPalette.brand900}44 0%, transparent 50%),
                        radial-gradient(at 100% 100%, ${currentPalette.brand950}66 0%, transparent 50%),
                        linear-gradient(135deg, #111827 0%, ${currentPalette.brand950} 100%)
                    `,
                }}
            />

            {visual.orbs.map((orb, i) => (
                <div
                    key={i}
                    className={`absolute ${orb.position} ${orb.size} ${orb.color} rounded-full ${orb.opacity} ${orb.blur} pointer-events-none transition-all duration-1000`}
                />
            ))}

            {(currentTier === "premium" || currentTier === "elite") && (
                <div
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{ opacity: 0.04 }}
                >
                    <div
                        className="absolute -inset-full"
                        style={{
                            background: `linear-gradient(90deg, transparent 30%, ${currentPalette.brand300} 50%, transparent 70%)`,
                            animation: "shimmer 4s infinite linear",
                        }}
                    />
                </div>
            )}

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                    {profile?.profile_image_url ? (
                        <div className="shrink-0 hidden sm:block">
                            <div
                                className="p-[2px] rounded-full transition-all duration-500"
                                style={{
                                    background: `linear-gradient(135deg, ${currentPalette.brand400}, ${currentPalette.brand600})`,
                                }}
                            >
                                <img
                                    src={profile.profile_image_url}
                                    alt="Profile"
                                    className="w-14 h-14 rounded-full border-2 border-white dark:border-gray-900 shadow-md object-cover"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="shrink-0 hidden sm:block">
                            <div
                                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-md transition-all duration-500"
                                style={{
                                    background: `linear-gradient(135deg, ${currentPalette.brand400}, ${currentPalette.brand600})`,
                                }}
                            >
                                {studentName.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    )}

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white/90 leading-tight">
                                {visual.greeting},{" "}
                                <span
                                    className="transition-colors duration-500"
                                    style={{ color: currentPalette.brand500 }}
                                >
                                    {studentName}
                                </span>
                                ! <img
                                    src={visual.icon}
                                    alt=""
                                    className="inline-block w-8 h-8 md:w-10 md:h-10 ml-2 object-contain align-text-bottom"
                                />
                            </h2>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base max-w-xl">
                            {visual.subtitle}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                    <SubscriptionTierBadge size="md" />
                    {profile?.total_active_course !== undefined && (
                        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                            {profile.total_active_course} active course{profile.total_active_course !== 1 ? "s" : ""}
                        </span>
                    )}
                </div>
            </div>

            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
}
