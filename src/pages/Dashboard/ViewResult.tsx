import { useEffect, useState } from "react";
import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { apiService, ResultItem } from "../../services/yogkulam.api";
import Badge from "../../components/ui/badge/Badge";
import { PieChartIcon, CheckCircleIcon, ShootingStarIcon, CalenderIcon, EyeIcon, DocsIcon } from "../../icons";
import Button from "../../components/ui/button/Button";

export default function ViewResults() {
    const [results, setResults] = useState<ResultItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await apiService.getResult();
                if (res.success) {
                    setResults(Array.isArray(res.data) ? res.data : [res.data]);
                }
            } catch (err) {
                console.error("Failed to fetch results", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchResults();
    }, []);

    const averagePercentage = results.length > 0
        ? Math.round(results.reduce((acc, curr) => acc + (curr.percentage || 0), 0) / results.length)
        : 0;

    const bestPercentage = results.length > 0
        ? Math.max(...results.map(r => r.percentage || 0))
        : 0;

    return (
        <>
            <PageMeta title="Performance Results" description="Detailed history of your course results and performance" />
            <PageBreadcrumb pageTitle="Exam Results" />

            <div className="space-y-8 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Banner */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-600 to-brand-900 border border-brand-500/30 p-8 sm:p-10 shadow-xl shadow-brand-500/10">
                    <div className="absolute top-0 right-0 w-160 h-160 bg-white opacity-[0.03] rounded-full blur-[80px] -mr-40 -mt-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-120 h-120 bg-brand-400 opacity-[0.08] rounded-full blur-[60px] -ml-20 -mb-20 pointer-events-none"></div>

                    <div className="relative z-10 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                            <DocsIcon className="w-4 h-4 text-white" />
                            <span className="text-xs font-semibold tracking-wide text-white uppercase">Academic Records</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                            Your Performance Dashboard
                        </h1>
                        <p className="text-lg text-brand-100/90 leading-relaxed font-medium">
                            Track your academic journey, view detailed marks, and celebrate your achievements across all enrolled courses.
                        </p>
                    </div>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                    <StatCard
                        title="Results Issued"
                        value={results.length.toString()}
                        icon={<CheckCircleIcon className="w-6 h-6" />}
                        color="brand"
                        delay="0ms"
                    />
                    <StatCard
                        title="Average Score"
                        value={`${averagePercentage}%`}
                        icon={<PieChartIcon className="w-6 h-6" />}
                        color="blue"
                        delay="100ms"
                    />
                    <StatCard
                        title="Best Performance"
                        value={`${bestPercentage}%`}
                        icon={<ShootingStarIcon className="w-6 h-6" />}
                        color="orange"
                        delay="200ms"
                    />
                    <StatCard
                        title="Last Issued"
                        value={results.length > 0 ? new Date(results[0].created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A'}
                        icon={<CalenderIcon className="w-6 h-6" />}
                        color="green"
                        delay="300ms"
                    />
                </div>

                {/* Results Section */}
                <div className="mt-12">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">My Examinations</h3>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">View and download your official academic results securely.</p>
                        </div>
                    </div>

                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-64 rounded-[32px] bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 animate-pulse"></div>
                            ))}
                        </div>
                    ) : results.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-[32px] bg-white dark:bg-gray-900/40 backdrop-blur-sm">
                            <div className="w-24 h-24 mb-6 rounded-full bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-500">
                                <DocsIcon className="w-12 h-12 opacity-80" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No results found</h4>
                            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">You haven't been issued any exam results yet. Complete your ongoing courses to see your performance here.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {results.map((item, idx) => (
                                <ResultCard key={item.id} item={item} index={idx} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

// Subcomponents

function StatCard({ title, value, icon, color, delay }: { title: string, value: string, icon: React.ReactNode, color: string, delay: string }) {
    const colorClasses = {
        brand: "bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-100 dark:border-brand-500/20",
        blue: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-500/20",
        orange: "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-500/20",
        green: "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border-green-100 dark:border-green-500/20",
    };

    return (
        <div
            className="relative overflow-hidden p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300 group"
            style={{ animationDelay: delay, animationFillMode: 'both' }}
        >
            <div className="flex items-start justify-between">
                <div className={`p-4 rounded-2xl ${colorClasses[color as keyof typeof colorClasses]} transition-transform duration-300 group-hover:scale-110`}>
                    {icon}
                </div>
            </div>
            <div className="mt-6">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">{title}</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{value}</p>
                </div>
            </div>
        </div>
    );
}

function ResultCard({ item, index }: { item: ResultItem, index: number }) {
    const isPass = (item.percentage || 0) >= 40;
    const statusText = item.status || (isPass ? 'PASS' : 'FAIL');

    return (
        <div
            className="group relative flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-[32px] overflow-hidden hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Top color indicator line */}
            <div className={`h-1.5 w-full ${isPass ? 'bg-green-500' : 'bg-red-500'}`}></div>

            <div className="p-8 grow flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <Badge
                        color={isPass ? 'success' : 'error'}
                        size="sm"
                        className="font-bold tracking-wider px-3 shadow-sm bg-opacity-10 backdrop-blur-sm"
                    >
                        {statusText}
                    </Badge>
                    <div className="flex items-center text-gray-400 text-xs font-semibold bg-gray-50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-800">
                        <CalenderIcon className="w-3.5 h-3.5 mr-1.5" />
                        {new Date(item.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                    </div>
                </div>

                <div className="mb-8 grow">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-500 mb-2">Program</p>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white leading-tight mb-3 line-clamp-2">
                        {item.course_name || "Unknown Course"}
                    </h4>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-800/60 rounded-lg border border-gray-100 dark:border-gray-800">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">ENR</span>
                        <span className="text-xs font-mono font-bold text-gray-700 dark:text-gray-300">{item.enrollment_number || "N/A"}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center text-center group-hover:bg-brand-50 dark:group-hover:bg-brand-500/5 group-hover:border-brand-100 dark:group-hover:border-brand-500/20 transition-colors">
                        <p className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 mb-1">Score</p>
                        <p className="text-lg font-black text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {item.score || 0} <span className="text-sm text-gray-400 font-semibold">/ {item.total_marks || 100}</span>
                        </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center text-center group-hover:bg-brand-50 dark:group-hover:bg-brand-500/5 group-hover:border-brand-100 dark:group-hover:border-brand-500/20 transition-colors">
                        <p className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 mb-1">Percentage</p>
                        <p className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {item.percentage || 0}%
                        </p>
                    </div>
                </div>

                <Link to={`/result-detail/${item.id}`} className="block mt-auto">
                    <Button
                        variant="primary"
                        className="w-full rounded-2xl py-3.5 shadow-lg shadow-brand-500/20 hover:shadow-xl hover:shadow-brand-500/30 transition-all active:scale-[0.98] font-bold text-sm"
                        startIcon={<EyeIcon className="w-4 h-4" />}
                    >
                        View Full Details
                    </Button>
                </Link>
            </div>
        </div>
    );
}
