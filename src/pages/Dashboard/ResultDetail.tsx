import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { apiService, ResultDetailResponse } from "../../services/yogkulam.api";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../../components/ui/table";
import Button from "../../components/ui/button/Button";
import { FileIcon, UserCircleIcon, GridIcon, ShootingStarIcon, CheckCircleIcon, DocsIcon, ChevronLeftIcon } from "../../icons";

export default function ResultDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [result, setResult] = useState<ResultDetailResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            if (!id) return;
            try {
                const res = await apiService.getResultDetail(id);
                if (res.success) {
                    setResult(res);
                }
            } catch (err) {
                console.error("Failed to fetch result detail", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 gap-4 min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
                <p className="text-gray-500 text-sm font-medium animate-pulse">Fetching official score report...</p>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center p-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 mb-6 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500">
                    <FileIcon className="w-12 h-12 opacity-80" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Record Not Found</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm">We couldn't locate the requested result detail. It may have been moved or removed.</p>
                <Button variant="primary" size="md" onClick={() => navigate(-1)} startIcon={<ChevronLeftIcon className="w-4 h-4" />}>
                    Go Back
                </Button>
            </div>
        );
    }

    const { data: summary, datadetail: subjects, profiledata: profile } = result;

    const getGradeInfo = (pct: number) => {
        if (pct >= 75) return { grade: "A+", label: "Excellent", color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20", dot: "bg-emerald-500" };
        if (pct >= 70) return { grade: "A", label: "V. Good", color: "text-green-500", bg: "bg-green-500/10 border-green-500/20", dot: "bg-green-500" };
        if (pct >= 60) return { grade: "B", label: "Good", color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/20", dot: "bg-blue-500" };
        if (pct >= 50) return { grade: "C", label: "Satisfied", color: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/20", dot: "bg-amber-500" };
        if (pct >= 34) return { grade: "D", label: "Barely Pass", color: "text-orange-500", bg: "bg-orange-500/10 border-orange-500/20", dot: "bg-orange-500" };
        return { grade: "F", label: "Fail", color: "text-red-500", bg: "bg-red-500/10 border-red-500/20", dot: "bg-red-500" };
    };

    const currentGrade = getGradeInfo(summary.percentage);

    const gradingSystem = [
        { grade: "A+", range: "75% & Above", label: "Excellent" },
        { grade: "A", range: "70% - 74%", label: "Very Good" },
        { grade: "B", range: "60% - 69%", label: "Good" },
        { grade: "C", range: "50% - 59%", label: "Satisfied" },
        { grade: "D", range: "34% - 49%", label: "Barely Pass" },
        { grade: "F", range: "0% - 33%", label: "Fail" },
    ];

    return (
        <>
            <PageMeta title="Official Result Card" description="Detailed academic performance and marksheet" />
            <PageBreadcrumb pageTitle="Result Details" />

            <div className="max-w-6xl mx-auto space-y-8 pb-24 px-4 sm:px-6 lg:px-8">

                {/* Result Detail Card */}
                <div className="bg-white dark:bg-gray-900 rounded-[32px] border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">

                    {/* Header Banner - Updated to match ViewResult premium style */}
                    <div className="relative overflow-hidden bg-linear-to-br from-brand-600 to-brand-900 border-b border-brand-500/30 p-8 sm:p-12 text-white shadow-brand-500/10">
                        <div className="absolute top-0 right-0 w-160 h-160 bg-white opacity-[0.03] rounded-full blur-[80px] -mr-40 -mt-20 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-120 h-120 bg-brand-400 opacity-[0.08] rounded-full blur-[60px] -ml-20 -mb-20 pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
                            <div className="text-center md:text-left max-w-2xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                                    <DocsIcon className="w-4 h-4 text-white" />
                                    <span className="text-xs font-semibold tracking-wide text-white uppercase">Official Transcript</span>
                                </div>
                                <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight leading-tight">
                                    Academic Marksheet
                                </h1>
                                <p className="text-lg text-brand-100/90 leading-relaxed font-medium">
                                    {summary.course_name}
                                </p>
                            </div>

                            <div className="flex flex-col items-center md:items-end gap-3 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                                <div className="text-6xl font-black text-white italic tracking-tighter flex items-start leading-none shadow-sm">
                                    {summary.percentage}<span className="text-3xl font-medium not-italic ml-1 text-white/50">%</span>
                                </div>
                                <div className={`flex items-center gap-2.5 px-5 py-1.5 rounded-full border ${currentGrade.bg} backdrop-blur-sm mt-1`}>
                                    <div className={`w-2 h-2 rounded-full ${currentGrade.dot} animate-pulse`}></div>
                                    <span className={`text-xl font-bold italic ${currentGrade.color}`}>{currentGrade.grade}</span>
                                    <span className={`text-xs font-bold uppercase tracking-wider ${currentGrade.color}`}>{currentGrade.label}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 sm:p-12">
                        {/* Student Info Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 dark:bg-gray-800/40 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 mb-12">
                            <div className="space-y-1.5">
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Candidate Name</p>
                                <div className="flex items-center gap-2">
                                    <UserCircleIcon className="w-4 h-4 text-brand-500" />
                                    <p className="font-bold text-gray-900 dark:text-white uppercase leading-none">{profile.student_name}</p>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Enrollment No.</p>
                                <div className="inline-flex px-2 py-0.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md">
                                    <p className="font-mono font-bold text-gray-700 dark:text-gray-300 tracking-tight text-sm">{summary.enrollment_number}</p>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Session</p>
                                <p className="font-bold text-gray-900 dark:text-white leading-none">{summary.session || "N/A"}</p>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Registration No.</p>
                                <p className="font-bold text-gray-900 dark:text-white font-mono text-sm leading-none">{summary.registration_number || "N/A"}</p>
                            </div>
                        </div>

                        {/* Marks & Grading Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
                            {/* Marks Table */}
                            <div className="lg:col-span-8 space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-brand-50 dark:bg-brand-500/10 rounded-xl text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-500/20">
                                        <GridIcon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Subject Performance</h3>
                                </div>

                                <div className="overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                                    <Table>
                                        <TableHeader className="bg-gray-50/80 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 flex-row">
                                            <TableRow className="border-none">
                                                <TableCell isHeader className="p-5 text-[11px] font-black uppercase tracking-wider text-gray-500">Subject</TableCell>
                                                <TableCell isHeader className="p-5 text-[11px] font-black uppercase tracking-wider text-gray-500 text-center whitespace-nowrap">Theory</TableCell>
                                                <TableCell isHeader className="p-5 text-[11px] font-black uppercase tracking-wider text-gray-500 text-center whitespace-nowrap">Practical</TableCell>
                                                <TableCell isHeader className="p-5 text-[11px] font-black uppercase tracking-wider text-gray-500 text-end">Total</TableCell>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {subjects.map((sub, idx) => (
                                                <TableRow key={idx} className="hover:bg-brand-50/30 dark:hover:bg-brand-500/5 border-b border-gray-100 dark:border-gray-800 last:border-none transition-colors">
                                                    <TableCell className="p-5">
                                                        <p className="font-bold text-gray-900 dark:text-white text-sm leading-snug mb-1">{sub.name || `Paper ${idx + 1}`}</p>
                                                        <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                                            <span className="text-[10px] font-bold text-gray-500 tracking-wider">CODE: </span>
                                                            <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono ml-1">{sub.code || `SUB-${100 + idx}`}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="p-5 text-center">
                                                        <div className="inline-flex flex-col items-center">
                                                            <span className="font-bold text-gray-900 dark:text-white text-base">{sub.theoryObtained}</span>
                                                            <span className="text-[10px] text-gray-400 font-bold border-t border-gray-200 dark:border-gray-700 pt-0.5 mt-0.5 min-w-[30px]">{sub.theoryMax}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="p-5 text-center">
                                                        <div className="inline-flex flex-col items-center">
                                                            <span className="font-bold text-gray-900 dark:text-white text-base">{sub.practicalObtained}</span>
                                                            <span className="text-[10px] text-gray-400 font-bold border-t border-gray-200 dark:border-gray-700 pt-0.5 mt-0.5 min-w-[30px]">{sub.practicalMax}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="p-5 text-end align-middle">
                                                        <span className="inline-flex min-w-12 justify-center px-3 py-1.5 bg-gray-900 text-white dark:bg-white/10 dark:text-white rounded-xl text-sm font-black italic shadow-sm tracking-tight">
                                                            {sub.total}
                                                        </span>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>

                            {/* Grading System Side Panel */}
                            <div className="lg:col-span-4 space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-brand-50 dark:bg-brand-500/10 rounded-xl text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-500/20">
                                        <FileIcon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Grading Scale</h3>
                                </div>

                                <div className="space-y-3 p-6 bg-gray-50 dark:bg-gray-800/40 rounded-3xl border border-gray-100 dark:border-gray-800">
                                    {gradingSystem.map((item) => {
                                        const isCurrent = currentGrade.grade === item.grade;
                                        return (
                                            <div
                                                key={item.grade}
                                                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 ${isCurrent
                                                    ? 'bg-white dark:bg-gray-800 border-brand-500 shadow-lg shadow-brand-500/10 scale-[1.03] ring-1 ring-brand-500/20 z-10 relative'
                                                    : 'border-transparent hover:bg-white dark:hover:bg-gray-800/60 opacity-70 hover:opacity-100'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black italic text-lg ${isCurrent ? 'bg-brand-500 text-white shadow-inner' : 'bg-gray-200 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400'
                                                        }`}>
                                                        {item.grade}
                                                    </div>
                                                    <div>
                                                        <p className={`text-sm font-black ${isCurrent ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                                                            {item.label}
                                                        </p>
                                                        <p className="text-[11px] font-bold text-gray-400 tracking-wider">
                                                            {item.range}
                                                        </p>
                                                    </div>
                                                </div>
                                                {isCurrent && (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(var(--brand-500),0.5)] animate-pulse"></div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Final Score Aggregate */}
                        <div className="relative overflow-hidden flex flex-col md:flex-row justify-between items-center p-8 bg-brand-900 text-white rounded-[32px] border border-brand-800 gap-6 shadow-xl shadow-brand-900/20">
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none"></div>

                            <div className="relative z-10 flex items-center gap-5">
                                <div className="p-4 bg-white/10 rounded-2xl border border-white/20 text-brand-100 backdrop-blur-md">
                                    <ShootingStarIcon className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em] mb-1.5 opacity-80">Aggregate Score</p>
                                    <h2 className="text-4xl sm:text-5xl font-black italic tracking-tighter leading-none">
                                        {summary.total_marks_obtained} <span className="text-2xl font-medium text-white/40 not-italic mx-1">/</span> <span className="text-3xl font-bold">{summary.total_marks}</span>
                                    </h2>
                                </div>
                            </div>

                            <div className="relative z-10 flex flex-col items-center md:items-end">
                                <p className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em] mb-2 opacity-80">Evaluation Status</p>
                                <div className="flex items-center gap-2.5 px-6 py-3.5 bg-black/20 rounded-2xl border border-white/10 backdrop-blur-md">
                                    <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
                                    <span className="text-xl font-black italic tracking-tight text-white">SUCCESSFUL</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center pt-4">
                    <Button
                        variant="outline"
                        onClick={() => navigate(-1)}
                        className="rounded-full px-8 py-2.5 border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-all font-semibold shadow-sm"
                        startIcon={<ChevronLeftIcon className="w-4 h-4" />}
                    >
                        Return to Dashboard
                    </Button>
                </div>
            </div>
        </>
    );
}
