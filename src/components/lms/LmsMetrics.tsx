import { useEffect, useState } from "react";
import { apiService, ProfileData } from "../../services/yogkulam.api";
import { BoxIconLine, GroupIcon, DollarLineIcon } from "../../icons";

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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {/* Metric 1: Total Courses Enrolled */}
            <MetricCard
                title="Enrolled Courses"
                value={profile?.course_enroll || "0"}
                icon={<GroupIcon className="text-gray-800 size-6 dark:text-white/90" />}
            />
            {/* Metric 2: Active Courses */}
            <MetricCard
                title="Active Courses"
                value={profile?.total_active_course?.toString() || "0"}
                icon={<BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />}
            />
            {/* Metric 3: Total Orders Amount Paid */}
            <MetricCard
                title="Amount Paid"
                value={`₹${profile?.total_order_amount_paid || "0"}`}
                icon={<DollarLineIcon className="text-gray-800 size-6 dark:text-white/90" />}
            />
            {/* Metric 4: Balance Remaining */}
            <MetricCard
                title="Balance Remaining"
                value={`₹${profile?.blance_remaining || "0"}`}
                icon={<DollarLineIcon className="text-gray-800 size-6 dark:text-white/90" />}
            />
        </div>
    );
}

function MetricCard({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
                {icon}
            </div>
            <div className="flex items-end justify-between mt-5">
                <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {title}
                    </span>
                    <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
                        {value}
                    </h4>
                </div>
            </div>
        </div>
    );
}
