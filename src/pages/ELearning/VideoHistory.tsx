import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, RecentVideoItem } from "../../services/yogkulam.api";
import { Link } from "react-router";

export default function VideoHistory() {
    const [history, setHistory] = useState<RecentVideoItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVideoHistory = async () => {
            try {
                const res = await apiService.getRecentViewVideo();
                if (res.success) {
                    setHistory(res.data);
                } else {
                    setError(res.message || "Failed to fetch video history");
                }
            } catch {
                setError("An error occurred while fetching video history");
            } finally {
                setIsLoading(false);
            }
        };

        fetchVideoHistory();
    }, []);

    return (
        <>
            <PageMeta title="Video History" description="Your recently watched videos" />

            <div className="space-y-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Continue Watching
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Pick up where you left off.
                        </p>
                    </div>

                    {history.length > 0 && (
                        <div className="text-sm font-medium text-gray-500">
                            {history.length} Videos
                        </div>
                    )}
                </div>

                {/* States */}
                {isLoading ? (
                    <div className="p-10 text-center text-gray-500">
                        Loading your history...
                    </div>
                ) : error ? (
                    <div className="p-10 text-center text-error-500">
                        {error}
                    </div>
                ) : history.length === 0 ? (
                    <div className="p-16 text-center border rounded-2xl bg-gray-50 dark:bg-gray-800/50">
                        <p className="font-medium text-gray-700 dark:text-gray-300">
                            No videos watched yet
                        </p>
                        <p className="text-sm mt-2 text-gray-500">
                            Start learning and your progress will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {history.map((video) => {
                            const progress = Math.min(
                                100,
                                Math.max(0, parseFloat(video.watching_percentage) || 0)
                            );

                            return (
                                <Link
                                    key={video.video_id}
                                    to={`/video/${video.order_id}`}
                                    className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                >
                                    {/* Thumbnail Section */}
                                    <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                        <img
                                            src={video.thumbnail_image}
                                            alt={video.video_topic}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />

                                        {/* Course Type */}
                                        {video.course_type && (
                                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold rounded-full text-gray-800">
                                                {video.course_type}
                                            </div>
                                        )}

                                        {/* Percentage Badge */}
                                        <div className="absolute top-4 right-4 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                            {progress}%
                                        </div>

                                        {/* Thicker Progress Bar */}
                                        <div className="absolute bottom-0 left-0 right-0 h-2 bg-white/30">
                                            <div
                                                className="h-2 bg-brand-500 transition-all duration-500"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-5 space-y-3">

                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-brand-500 transition-colors">
                                            {video.video_topic}
                                        </h3>

                                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                                            {video.course_name}
                                        </p>

                                        {/* Resume CTA */}
                                        <div className="pt-2">
                                            <span className="inline-flex items-center text-sm font-medium text-brand-500 group-hover:translate-x-1 transition-transform">
                                                Resume Watching →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}