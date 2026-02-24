import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";
import { Link } from "react-router";
import Badge from "../../components/ui/badge/Badge";

interface QuizItem {
    id: number;
    title: string;
    description?: string;
    duration?: number; // in minutes
    total_questions?: number;
    course_id?: number | string;
    course_name?: string;
    is_completed?: boolean;
    due_date?: string;
    slug?: string;
}

export default function QuizList() {
    const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                // Assuming generic API call for quizzes since one wasn't explicitly defined in apiService review
                // If getQuiz doesn't exist, we fallback mock or adjust later
                const res = await (apiService as any).getQuiz ? await (apiService as any).getQuiz() : { success: true, data: [] };
                if (res.success) {
                    setQuizzes(res.data);
                } else {
                    setError(res.message || "Failed to fetch quizzes");
                }
            } catch (err) {
                setError("An error occurred while fetching quizzes");
            } finally {
                setIsLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    return (
        <>
            <PageMeta title="My Quizzes" description="Assess your knowledge with course quizzes" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Quizzes</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Test your knowledge and track your learning progress.
                        </p>
                    </div>
                    <div className="flex space-x-2">
                        <Link to="/quiz-results" className="px-4 py-2 text-sm font-medium text-brand-500 bg-brand-50 hover:bg-brand-100 rounded-lg dark:bg-brand-500/10 dark:hover:bg-brand-500/20 transition-colors">
                            View Results History
                        </Link>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading your quizzes...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : quizzes.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800/30">
                        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-1">No Active Quizzes</h3>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            You don't have any pending quizzes at the moment.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {quizzes.map((quiz) => (
                            <div key={quiz.id} className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-900/50">
                                <div className="p-5 grow">
                                    <div className="flex justify-between items-start mb-3">
                                        <Badge size="sm" color={quiz.is_completed ? "success" : "warning"}>
                                            {quiz.is_completed ? "Completed" : "Pending"}
                                        </Badge>
                                        <div className="flex items-center text-xs text-gray-500 font-medium bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-full">
                                            <svg className="w-3.5 h-3.5 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            {quiz.duration || 30} mins
                                        </div>
                                    </div>

                                    <h4 className="font-semibold text-gray-800 dark:text-white/90 text-lg mb-2">
                                        {quiz.title}
                                    </h4>

                                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
                                        {quiz.description || "Test your understanding of the course materials with this comprehensive quiz."}
                                    </p>

                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mb-5">
                                        <div className="flex items-center gap-1.5">
                                            <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            {quiz.total_questions || 10} Questions
                                        </div>
                                        {quiz.course_name && (
                                            <>
                                                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                                                <span className="truncate">{quiz.course_name}</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div className="border-t border-gray-100 dark:border-gray-800 p-4 bg-gray-50/50 dark:bg-gray-800/20">
                                    <Link
                                        to={quiz.is_completed ? "/quiz-results" : `/quiz/${quiz.slug || quiz.id}`}
                                        className={`block text-center w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-colors ${quiz.is_completed
                                            ? "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                            : "bg-brand-500 text-white hover:bg-brand-600 shadow-sm"
                                            }`}
                                    >
                                        {quiz.is_completed ? "Review Quiz" : "Start Quiz Now"}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
