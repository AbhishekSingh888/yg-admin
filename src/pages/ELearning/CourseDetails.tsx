import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { apiService, MyCourseVideoResponse, MyCourseVideoTopic } from "../../services/yogkulam.api";

export default function CourseDetails() {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();

    const [courseData, setCourseData] = useState<MyCourseVideoResponse["data"] | null>(null);
    const [activeVideo, setActiveVideo] = useState<MyCourseVideoTopic | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const location = useLocation();

    useEffect(() => {
        const fetchCourseDetails = async () => {
            if (!courseId) return;
            try {
                setIsLoading(true);
                const res = await apiService.getMyCourseVideo(courseId);
                if (res.success && res.data) {
                    setCourseData(res.data);

                    const queryParams = new URLSearchParams(location.search);
                    const initialVideoId = queryParams.get("videoId");
                    let foundVideo: MyCourseVideoTopic | undefined;

                    // Try to find the initial video
                    if (initialVideoId && res.data.length > 0) {
                        for (const section of res.data) {
                            foundVideo = section.topic?.find(t => t.id.toString() === initialVideoId);
                            if (foundVideo) break;
                        }
                    }

                    if (foundVideo) {
                        setActiveVideo(foundVideo);
                    } else {
                        // By default, find the first available video to set as active
                        if (res.data.length > 0) {
                            for (const section of res.data) {
                                if (section.topic && section.topic.length > 0) {
                                    setActiveVideo(section.topic[0]);
                                    break;
                                }
                            }
                        }
                    }
                } else {
                    setError(res.message || "Failed to load course details.");
                }
            } catch (err: any) {
                setError(err.message || "An error occurred fetching the course.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchCourseDetails();
    }, [courseId, location.search]);

    // Utility to handle extracting embed URLs from Vimeo or Youtube if needed
    const getEmbedUrl = (url: string | undefined) => {
        if (!url) return "";
        if (url.includes("vimeo.com")) {
            // Convert https://vimeo.com/1096558269?share=copy to https://player.vimeo.com/video/1096558269
            const videoId = url.split("vimeo.com/")[1]?.split("?")[0];
            return videoId ? `https://player.vimeo.com/video/${videoId}` : url;
        }
        if (url.includes("youtube.com") || url.includes("youtu.be")) {
            const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&]+)/);
            return match ? `https://www.youtube.com/embed/${match[1]}` : url;
        }
        return url; // Default fallback
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-500 font-medium">Loading Course Experience...</p>
            </div>
        );
    }

    if (error || !courseData) {
        return (
            <div className="p-10 text-center flex flex-col items-center min-h-[50vh] justify-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Oops!</h2>
                <p className="text-error-500 mb-6">{error || "Course data not found."}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <>
            <PageMeta title={activeVideo?.title || "Course Details"} description="Learn from our premium course platform" />

            {/* Main Layout Container */}
            <div className="flex flex-col xl:flex-row gap-6 max-w-7xl mx-auto pb-10">

                {/* Left Area - Video Player and Content */}
                <div className="w-full xl:w-2/3 flex flex-col gap-6">

                    {/* Video Player Section */}
                    <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200 dark:ring-gray-800">
                        {activeVideo && activeVideo.video_url ? (
                            <iframe
                                src={getEmbedUrl(activeVideo.video_url)}
                                className="w-full h-full border-0 absolute top-0 left-0"
                                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                                allowFullScreen
                                title={activeVideo.title}
                            ></iframe>
                        ) : (
                            <div className="flex items-center justify-center h-full w-full bg-gray-900">
                                <p className="text-gray-400 font-medium flex items-center gap-2">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                    No video available for this lesson
                                </p>
                            </div>
                        )}

                        {/* Status Overlays */}
                        {activeVideo?.unlock_video === "no" && activeVideo.video_url === "" && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center">
                                <LockIcon className="w-12 h-12 mb-3 text-white/70" />
                                <h3 className="text-xl font-bold mb-2">Lesson Locked</h3>
                                <p className="text-sm text-gray-300">Complete previous lessons to unlock this content.</p>
                            </div>
                        )}
                    </div>

                    {/* Video Information */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                            {activeVideo?.title || "Welcome to the Course"}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                            {activeVideo?.video_duration && activeVideo.video_duration !== "00:00:00" && (
                                <span className="flex items-center gap-1.5">
                                    <ClockIcon className="w-4 h-4" /> {activeVideo.video_duration}
                                </span>
                            )}
                            {activeVideo?.total_view !== undefined && (
                                <span className="flex items-center gap-1.5">
                                    <EyeIcon className="w-4 h-4" /> {activeVideo.total_view} views
                                </span>
                            )}
                            {activeVideo?.status && (
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${activeVideo.status.toLowerCase() === 'completed'
                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                    }`}>
                                    {activeVideo.status}
                                </span>
                            )}
                        </div>

                        <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 whitespace-pre-line">
                            {activeVideo?.content ? (
                                <p>{activeVideo.content}</p>
                            ) : (
                                <p className="italic text-gray-400">No description provided for this lesson.</p>
                            )}
                        </div>

                        {/* Resources Section if there are links in content */}
                        {activeVideo?.content && activeVideo.content.includes("http") && (
                            <div className="mt-8 p-5 bg-brand-50/50 dark:bg-brand-900/10 rounded-xl border border-brand-100 dark:border-brand-900/20">
                                <h3 className="font-semibold text-brand-800 dark:text-brand-300 flex items-center gap-2 mb-3">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                    Helpful Resources
                                </h3>
                                <div className="text-sm text-gray-600 dark:text-gray-400 prose dark:prose-invert">
                                    <div dangerouslySetInnerHTML={{
                                        __html: activeVideo.content.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-brand-600 dark:text-brand-400 hover:underline break-all">$1</a>')
                                    }} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Area - Course Curriculum / Syllabus */}
                <div className="w-full xl:w-1/3 flex flex-col">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm xl:sticky xl:top-24 overflow-hidden flex flex-col xl:h-[80vh]">
                        <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Course Content</h2>
                            <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                                <span>{courseData.length} Sections</span>
                                <span>
                                    {courseData.reduce((acc, curr) => acc + (curr.topic?.length || 0), 0)} Lessons
                                </span>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto no-scrollbar">
                            <div className="divide-y divide-gray-100 dark:divide-gray-800/60">
                                {courseData.map((section, idx) => (
                                    <CourseSection
                                        key={section.id}
                                        section={section}
                                        index={idx}
                                        activeVideo={activeVideo}
                                        setActiveVideo={setActiveVideo}
                                    />
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

// Collapsible Section Component
function CourseSection({
    section,
    index,
    activeVideo,
    setActiveVideo,
}: {
    section: MyCourseVideoResponse["data"][0];
    index: number;
    activeVideo: MyCourseVideoTopic | null;
    setActiveVideo: React.Dispatch<React.SetStateAction<MyCourseVideoTopic | null>>;
}) {
    // Determine if this section contains the currently playing video
    const hasActiveVideo = section.topic?.some((t) => t.id === activeVideo?.id);
    const [isOpen, setIsOpen] = useState(index === 0 || hasActiveVideo);

    // Auto-expand if the active video is inside
    useEffect(() => {
        if (hasActiveVideo) setIsOpen(true);
    }, [hasActiveVideo]);

    const toggle = () => setIsOpen(!isOpen);

    // Total topics in this section
    const topicCount = section.topic?.length || 0;

    // Completed topics
    const completedCount = section.topic?.filter(t => t.status?.toLowerCase() === 'completed').length || 0;

    return (
        <div className="bg-white dark:bg-gray-900 transition-colors">
            {/* Section Header */}
            <button
                onClick={toggle}
                className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors text-left focus:outline-none group"
            >
                <div className="flex-1 pr-4">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        Section {index + 1}: {section.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500 font-medium">
                        <span>{completedCount} / {topicCount} completed</span>
                    </div>
                </div>
                <div className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDownIcon className="w-5 h-5" />
                </div>
            </button>

            {/* Section Content (Topics/Lessons) */}
            {isOpen && section.topic && section.topic.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-900/50 pb-2">
                    {section.topic.map((lesson, lessonIdx) => {
                        const isActive = activeVideo?.id === lesson.id;
                        const isCompleted = lesson.status?.toLowerCase() === 'completed';
                        // const isLocked = lesson.unlock_video === "no" && !isCompleted && !isActive; // Example logic

                        return (
                            <button
                                key={lesson.id}
                                onClick={() => setActiveVideo(lesson)}
                                className={`w-full text-left p-3 pl-8 flex items-start gap-4 transition-all duration-200 border-l-2
                  ${isActive
                                        ? 'bg-brand-50/80 dark:bg-brand-900/20 border-brand-500'
                                        : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-800'
                                    }
                `}
                            >
                                {/* Status Icon */}
                                <div className={`mt-0.5 shrink-0 flex items-center justify-center w-5 h-5 rounded-full border ${isCompleted
                                    ? 'bg-green-500 border-green-500 text-white'
                                    : isActive
                                        ? 'border-brand-500 text-brand-500'
                                        : 'border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'
                                    }`}
                                >
                                    {isCompleted ? (
                                        <CheckIcon className="w-3 h-3" />
                                    ) : isActive ? (
                                        <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
                                    ) : (
                                        <PlayIcon className="w-2.5 h-2.5 ml-0.5" />
                                    )}
                                </div>

                                {/* Lesson Info */}
                                <div className="flex-1 min-w-0">
                                    <h4 className={`text-sm font-medium leading-snug line-clamp-2 ${isActive ? 'text-brand-700 dark:text-brand-300' : 'text-gray-700 dark:text-gray-300'
                                        }`}>
                                        {lessonIdx + 1}. {lesson.title}
                                    </h4>

                                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-gray-500">
                                        {lesson.video_duration && lesson.video_duration !== "00:00:00" && (
                                            <span className="flex items-center gap-1">
                                                <ClockIcon className="w-3 h-3" /> {lesson.video_duration}
                                            </span>
                                        )}
                                        {lesson.percentage_view && lesson.percentage_view !== "0" && lesson.percentage_view !== "" && (
                                            <span className="text-brand-600 font-medium">{Math.floor(parseFloat(lesson.percentage_view))}% viewed</span>
                                        )}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            {isOpen && (!section.topic || section.topic.length === 0) && (
                <div className="p-4 pl-8 text-sm text-gray-500 italic bg-gray-50 dark:bg-gray-900/50">
                    No lessons available in this section yet.
                </div>
            )}
        </div>
    );
}

// Minimal inline icons to avoid external dependencies if not installed globally
function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" {...props}>
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}

function PlayIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
            <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
    );
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );
}

function EyeIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}

function LockIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
    );
}

function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
            <polyline points="6 9 12 15 18 9" />
        </svg>
    );
}
