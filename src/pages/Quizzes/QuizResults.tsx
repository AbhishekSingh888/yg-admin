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

// Extend based on actual result shape
interface LocalResultItem {
    id: number;
    quiz_title?: string;
    course_name?: string;
    score: number;
    total_score: number;
    percentage: number;
    status: string; // "Pass", "Fail"
    taken_at: string;
}

export default function QuizResults() {
    const [results, setResults] = useState<LocalResultItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                // Using getResult API which returns GetResultResponse
                const res = await apiService.getResult();
                if (res.success) {
                    // Adapt to array if necessary, assuming data contains the array or is the array
                    const resultData = Array.isArray(res.data) ? res.data : [res.data];
                    setResults(resultData as any as LocalResultItem[]);
                } else {
                    setError(res.message || "Failed to fetch quiz results");
                }
            } catch (err) {
                setError("An error occurred while fetching your results");
            } finally {
                setIsLoading(false);
            }
        };
        fetchResults();
    }, []);

    const getStatusColor = (status: string, percentage: number) => {
        if (status.toLowerCase() === 'pass' || percentage >= 60) return 'success';
        if (status.toLowerCase() === 'fail' || percentage < 60) return 'error';
        return 'warning';
    };

    return (
        <>
            <PageMeta title="Quiz Results" description="View your quiz and assessment results" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Performance History</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            A detailed review of your past quiz attempts and scores.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading results...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : results.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <p className="font-medium text-gray-700 dark:text-gray-300">No results found</p>
                        <p className="text-sm mt-1">Take a quiz to see your performance here.</p>
                    </div>
                ) : (
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Assessment
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Date Taken
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400">
                                        Score
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400">
                                        Percentage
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
                                {results.map((result, idx) => {
                                    const percent = result.percentage || Math.round((result.score / result.total_score) * 100) || 0;
                                    const status = result.status || (percent >= 60 ? 'Pass' : 'Fail');

                                    return (
                                        <TableRow key={result.id || idx} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                            <TableCell className="py-4 px-4">
                                                <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                    {result.quiz_title || `Quiz Evaluation #${result.id || idx + 1}`}
                                                </p>
                                                {result.course_name && (
                                                    <p className="text-xs text-gray-500 mt-0.5">{result.course_name}</p>
                                                )}
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                                {result.taken_at ? new Date(result.taken_at).toLocaleDateString() : new Date().toLocaleDateString()}
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-center font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                <span className="bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded text-gray-700 dark:text-gray-300">
                                                    {result.score} / {result.total_score || 100}
                                                </span>
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <span className={`font-semibold text-theme-sm ${percent >= 60 ? 'text-success-500' : 'text-error-500'}`}>
                                                        {percent}%
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                                <Badge
                                                    size="sm"
                                                    color={getStatusColor(status, percent)}
                                                >
                                                    {status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-end">
                                                <button className="text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors p-2 hover:bg-brand-50 dark:hover:bg-brand-500/10 rounded-lg">
                                                    Review
                                                </button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>
        </>
    );
}
