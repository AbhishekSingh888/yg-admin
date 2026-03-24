import { useEffect, useState } from "react";
import { apiService, ProfileData } from "../../services/yogkulam.api";

export default function LmsMetrics() {
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await apiService.getProfile();
                if (res.success) {
                    setProfile(res.data);
                } else {
                    setError(res.message || "Failed to fetch profile");
                }
            } catch (err) {
                setError("An error occurred while fetching metrics");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (isLoading) {
        return <div className="p-4 text-center">Loading metrics...</div>;
    }

    if (error) {
        return <div className="p-4 text-red-500 text-center">{error}</div>;
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 md:gap-6">
            <MetricCard
                title="Enrolled Courses"
                value={profile?.course_enroll || "0"}
                icon='/images/icons/social.png'
            />
            <MetricCard
                title="Active Courses"
                value={profile?.total_active_course?.toString() || "0"}
                icon={'/images/icons/course-active.png'}
            />
            <MetricCard
                title="Amount Paid"
                value={`₹${profile?.total_order_amount_paid || "0"}`}
                icon={'/images/lms/welcome/premium.png'}
            />
            <MetricCard
                title="Balance Remaining"
                value={`₹${profile?.blance_remaining || "0"}`}
                icon={'/images/lms/welcome/elite.png'}
            />
        </div>
    );
}

function MetricCard({
    title,
    value,
    icon,
}: {
    title: string;
    value: string | number;
    icon: string;
}) {
    return (
        <div className="group rounded-xl border border-gray-200 bg-white px-4 py-3 
                    dark:border-gray-800 dark:bg-white/3
                    transition-all duration-300 
                    hover:shadow-md hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
                <div className="flex items-center justify-center w-10 h-10 
                        rounded-lg bg-gray-100 dark:bg-gray-800
                        transition-all duration-300 
                        group-hover:scale-105">
                    <img
                        src={icon}
                        alt={title}
                        className="w-5 h-5 object-contain opacity-80 group-hover:opacity-100 transition"
                    />
                </div>

                <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                    {title}
                </span>
            </div>

            <h4 className="mt-3 text-xl font-bold text-gray-800 dark:text-white/90 tracking-tight">
                {value}
            </h4>
        </div>
    );
}