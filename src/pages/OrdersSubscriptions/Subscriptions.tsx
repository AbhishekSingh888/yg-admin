import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, MyCourseItem } from "../../services/yogkulam.api";
import { Link } from "react-router";
import Badge from "../../components/ui/badge/Badge";
import Button from "../../components/ui/button/Button";
import {
    VideoIcon,
    UserCircleIcon,
    ArrowRightIcon
} from "../../icons";
import CourseCard from "../../components/lms/CourseCard";

export default function Subscriptions() {
    const [courses, setCourses] = useState<MyCourseItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSubscriptions = async () => {
            try {
                const res = await apiService.getMyCourses();
                if (res.success) {
                    setCourses(res.data);
                } else {
                    setError(res.message || "Failed to fetch subscriptions");
                }
            } catch (err) {
                setError("An error occurred while fetching subscriptions");
            } finally {
                setIsLoading(false);
            }
        };
        fetchSubscriptions();
    }, []);

    return (
        <>
            <PageMeta title="My Subscriptions" description="View your active course subscriptions" />
            <div className="space-y-6">
                {/* Header Section */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Subscriptions</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Manage your enrolled courses and view access details.
                            </p>
                        </div>
                        {courses.length > 0 && (
                            <Badge color="success" variant="light">
                                {courses.length} Active Subscriptions
                            </Badge>
                        )}
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center p-20 rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Loading subscriptions...</p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="p-10 text-center rounded-2xl border border-error-100 bg-error-50 dark:bg-error-500/5 dark:border-error-500/20">
                        <p className="text-error-500 font-medium">{error}</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="p-20 text-center rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
                        <div className="flex flex-col items-center gap-4 max-w-sm mx-auto">
                            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                                <VideoIcon className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">No active subscriptions</h3>
                                <p className="text-gray-500 dark:text-gray-400 mt-1">
                                    You haven't enrolled in any courses yet. Explore our catalog to get started.
                                </p>
                            </div>
                            <Button variant="primary" onClick={() => window.location.href = "/courses"}>
                                Browse Courses
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                        {courses.map((course) => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                progress={65}
                                status="active"
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
