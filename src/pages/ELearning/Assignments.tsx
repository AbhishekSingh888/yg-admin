import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";

// Assuming assignment structure
interface AssignmentItem {
    id: number;
    course_name?: string;
    title: string;
    due_date?: string;
    status: string;
    score?: number;
    total_marks?: number;
}

export default function Assignments() {
    const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const res = await apiService.getAssignment();
                if (res.success) {
                    setAssignments(res.data);
                } else {
                    setError(res.message || "Failed to fetch assignments");
                }
            } catch (err) {
                setError("An error occurred while fetching assignments");
            } finally {
                setIsLoading(false);
            }
        };
        fetchAssignments();
    }, []);

    return (
        <>
            <PageMeta title="Assignments" description="View and manage your assignments" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Assignments</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Track your pending and completed assignments across all courses.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading assignments...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : assignments.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <p className="font-medium text-gray-700 dark:text-gray-300">No assignments found</p>
                        <p className="text-sm mt-1">You're all caught up! Check back later.</p>
                    </div>
                ) : (
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Assignment
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Course
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Due Date
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Score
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
                                {assignments.map((item) => (
                                    <TableRow key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                        <TableCell className="py-4 px-4">
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                {item.title}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {item.course_name || "General"}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {item.due_date ? new Date(item.due_date).toLocaleDateString() : 'No Deadline'}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {item.score !== undefined && item.total_marks !== undefined ?
                                                `${item.score} / ${item.total_marks}` :
                                                '-'
                                            }
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            <Badge
                                                size="sm"
                                                color={
                                                    item.status.toLowerCase() === "submitted" || item.status.toLowerCase() === "graded" || item.status.toLowerCase() === "completed"
                                                        ? "success"
                                                        : item.status.toLowerCase() === "pending"
                                                            ? "warning"
                                                            : "error"
                                                }
                                            >
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-end">
                                            <button className="text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors py-1.5 px-3 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-500/10">
                                                {item.status.toLowerCase() === "pending" ? "Submit" : "View"}
                                            </button>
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
