import { useEffect, useState } from "react";
import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { apiService, SubscriptionItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";
import Button from "../../components/ui/button/Button";
import { VideoIcon } from "../../icons";

export default function Subscriptions() {
    const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSubscriptions = async () => {
            try {
                const res = await apiService.getSubscriptions();
                if (res.success) {
                    setSubscriptions(res.data);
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
                        {subscriptions.length > 0 && (
                            <Badge color="success" variant="light">
                                {subscriptions.length} Active Subscriptions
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
                ) : subscriptions.length === 0 ? (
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
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Subscription
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Type
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Enrolled On
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Validity
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-end text-theme-xs dark:text-gray-400">
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {subscriptions.map((sub) => (
                                    <TableRow key={sub.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                        <TableCell className="py-4 px-4 min-w-[200px]">
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                {sub.subscription_name || sub.course_name}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                {sub.category_name}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {sub.course_type}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {new Date(sub.order_date).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                            {sub.course_validity}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            <Badge
                                                size="sm"
                                                color={
                                                    sub.subscription_status?.toLowerCase() === "active"
                                                        ? "success"
                                                        : sub.subscription_status?.toLowerCase() === "expired"
                                                            ? "error"
                                                            : "warning"
                                                }
                                            >
                                                {sub.subscription_status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-end">
                                            <Link
                                                to={`/learning-page`} // Using an existing relevant screen or link it out directly
                                                className="inline-flex py-1.5 px-3 text-xs font-semibold rounded-lg text-brand-600 bg-brand-50 hover:bg-brand-100 dark:text-brand-400 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 transition-colors"
                                            >
                                                View Course
                                            </Link>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>
        </>
    );
}
