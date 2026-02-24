import { useEffect, useState } from "react";
import { apiService, ProfileData } from "../../services/yogkulam.api";

export default function WelcomeBanner() {
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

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
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 mb-6 animate-pulse">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
        );
    }

    const studentName = profile?.student_name || profile?.first_name || "Student";

    return (
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-r from-brand-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 dark:border-gray-800 md:p-8 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-brand-500 rounded-full opacity-10 blur-2xl"></div>
            <div className="absolute bottom-0 left-1/2 w-40 h-40 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white/90 mb-2">
                        Welcome back, <span className="text-brand-500">{studentName}</span>! 👋
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
                        Track your progress, join live classes, and continue learning today.
                    </p>
                </div>

                {profile?.profile_image_url && (
                    <div className="hidden md:block">
                        <img
                            src={profile.profile_image_url}
                            alt="Profile"
                            className="w-16 h-16 rounded-full border-2 border-white dark:border-gray-800 shadow-md object-cover"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
