import { useEffect, useState } from "react";
import { apiService, LiveClassItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

export default function RecentLiveClasses() {
    const [liveClasses, setLiveClasses] = useState<LiveClassItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchLiveClasses = async () => {
            try {
                const res = await apiService.getRecentCourseLiveClass();
                if (res.success) {
                    setLiveClasses(res.data);
                } else {
                    setError(res.message || "Failed to fetch live classes");
                }
            } catch (err) {
                setError("An error occurred while fetching live classes");
            } finally {
                setIsLoading(false);
            }
        };
        fetchLiveClasses();
    }, []);

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
            <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Recent & Upcoming Live Classes
                    </h3>
                </div>
            </div>

            {isLoading ? (
                <div className="p-4 text-center">Loading live classes...</div>
            ) : error ? (
                <div className="p-4 text-red-500 text-center">{error}</div>
            ) : liveClasses.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No live classes available</div>
            ) : (
                <div className="max-w-full overflow-x-auto">
                    <Table>
                        <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
                            <TableRow>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Course / Topic
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Scheduled At
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Duration (min)
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Status
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Action
                                </TableCell>
                            </TableRow>
                        </TableHeader>

                        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {liveClasses.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="py-3">
                                        <div>
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                {item.title}
                                            </p>
                                            <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                                                {item.course_title}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {item.scheduled_at ? new Date(item.scheduled_at).toLocaleString() : 'TBA'}
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {item.duration || '-'}
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        <Badge
                                            size="sm"
                                            color={
                                                item.status === "Completed"
                                                    ? "success"
                                                    : item.status === "Scheduled"
                                                        ? "warning"
                                                        : "primary"
                                            }
                                        >
                                            {item.status || "Unknown"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {item.meeting_url && item.status !== "Completed" ? (
                                            <a
                                                href={item.meeting_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
                                            >
                                                Join Class
                                            </a>
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
