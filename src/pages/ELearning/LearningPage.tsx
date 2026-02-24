import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, MyCourseItem } from "../../services/yogkulam.api";
import { Link } from "react-router";
import CourseCard from "../../components/lms/CourseCard";

export default function LearningPage() {
    const [courses, setCourses] = useState<MyCourseItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await apiService.getMyCourses();
                if (res.success) {
                    setCourses(res.data);
                } else {
                    setError(res.message || "Failed to fetch courses");
                }
            } catch (err) {
                setError("An error occurred while fetching courses");
            } finally {
                setIsLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <>
            <PageMeta title="My Learning" description="Access your enrolled courses and learning materials" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Learning</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Pick up where you left off and continue your learning journey.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading your learning materials...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : courses.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">You are not enrolled in any courses yet.</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {courses.map((course) => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                progress={65}
                                status="active"
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
