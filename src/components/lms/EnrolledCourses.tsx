import { useEffect, useState } from "react";
import { apiService, MyCourseItem } from "../../services/yogkulam.api";
import { Link } from "react-router";

export default function EnrolledCourses() {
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
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-4 pt-4 dark:border-gray-800 dark:bg-white/3 sm:px-6">
            <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                    My Enrolled Courses
                </h3>
            </div>

            {isLoading ? (
                <div className="p-4 text-center">Loading courses...</div>
            ) : error ? (
                <div className="p-4 text-red-500 text-center">{error}</div>
            ) : courses.length === 0 ? (
                <div className="p-4 text-center text-gray-500">You are not enrolled in any courses yet.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {courses.slice(0, 3).map((course) => (
                        <div key={course.id} className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="h-32 bg-gray-100 dark:bg-gray-800 relative">
                                {course.course_image ? (
                                    <img src={course.course_image} alt={course.course_name} className="w-full h-full object-cover" />
                                ) : (
                                    <img
                                        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
                                        alt="Course Placeholder"
                                        className="w-full h-full object-cover opacity-60"
                                    />
                                )}
                            </div>
                            <div className="p-4">
                                <h4 className="font-semibold text-gray-800 dark:text-white/90 mb-2 truncate" title={course.course_name}>
                                    {course.course_name}
                                </h4>
                                <div className="flex items-center justify-between text-theme-xs text-gray-500 dark:text-gray-400 mb-3">
                                    <span>Enrolled: {course.enrollment_allotted ? new Date(course.enrollment_allotted).toLocaleDateString() : 'N/A'}</span>
                                </div>

                                <Link
                                    to={`/courses/${course.course_slug || course.id}`}
                                    className="block w-full text-center py-2 px-4 rounded-lg bg-gray-100 dark:bg-gray-800 text-theme-sm font-medium text-gray-800 dark:text-white/90 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                                >
                                    Continue Learning
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
