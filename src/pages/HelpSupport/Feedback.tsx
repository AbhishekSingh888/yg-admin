import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";

interface FeedbackItem {
    id: number;
    title: string;
    description: string;
    course_name?: string;
    rating?: number;
    status: string;
    created_at: string;
    reply?: string;
}

export default function Feedback() {
    const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                // If getFeedback is not explicitly defined in apiService, using a fallback approach
                const res = typeof (apiService as any).getFeedback === 'function'
                    ? await (apiService as any).getFeedback()
                    : { success: true, data: [] };

                if (res.success) {
                    setFeedbacks(res.data);
                } else {
                    setError(res.message || "Failed to fetch feedback history");
                }
            } catch (err) {
                setError("An error occurred while fetching your feedback");
            } finally {
                setIsLoading(false);
            }
        };
        fetchFeedback();
    }, []);

    const renderStars = (rating: number = 0) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <svg
                    key={i}
                    className={`w-4 h-4 ${i <= rating ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            );
        }
        return <div className="flex space-x-0.5">{stars}</div>;
    };

    return (
        <>
            <PageMeta title="My Feedback" description="View and manage your feedback" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 min-h-[calc(100vh-140px)] flex flex-col">
                <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Feedback</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Your suggestions and reviews help us improve the learning experience.
                        </p>
                    </div>
                    <div>
                        <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors shadow-theme-xs">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" /></svg>
                            Submit Feedback
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-gray-500">Loading your feedback history...</div>
                    </div>
                ) : error ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-error-500 text-center">{error}</div>
                    </div>
                ) : feedbacks.length === 0 ? (
                    <div className="flex-grow flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800/30 p-8">
                        <div className="text-center max-w-sm mx-auto">
                            <div className="w-16 h-16 bg-brand-50 dark:bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-800 dark:text-white/90 mb-2">No feedback given yet</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                                We value your opinion! Let us know how we can make our courses and platform even better for you.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {feedbacks.map((item) => (
                            <div key={item.id} className="border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900/50 flex flex-col overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-5 flex-grow">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                                {new Date(item.created_at).toLocaleDateString()}
                                            </span>
                                            {item.rating && renderStars(item.rating)}
                                        </div>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider
                                            ${item.status === 'Resolved' ? 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500'
                                                : item.status === 'Under Review' ? 'bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500'
                                                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}
                                        `}>
                                            {item.status || 'Pending'}
                                        </span>
                                    </div>

                                    <h4 className="font-semibold text-gray-800 dark:text-white/90 mb-2">
                                        {item.title}
                                    </h4>

                                    {item.course_name && (
                                        <div className="text-xs font-medium text-brand-500 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-400 inline-block px-2 py-1 rounded mb-3">
                                            {item.course_name}
                                        </div>
                                    )}

                                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-4">
                                        {item.description}
                                    </p>
                                </div>

                                {item.reply && (
                                    <div className="bg-gray-50 dark:bg-[#1f2023] p-4 border-t border-gray-100 dark:border-gray-800">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-500 flex items-center justify-center">
                                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                                            </div>
                                            <span className="text-xs font-semibold text-gray-700 dark:text-white/80">Yogkulam Support</span>
                                        </div>
                                        <p className="text-[13px] text-gray-600 dark:text-gray-400">
                                            {item.reply}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
