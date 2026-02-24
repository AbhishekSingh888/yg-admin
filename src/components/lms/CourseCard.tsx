import { Link } from "react-router";
import Badge from "../../components/ui/badge/Badge";
import Button from "../../components/ui/button/Button";
import { UserCircleIcon, VideoIcon } from "../../icons";
import { MyCourseItem } from "../../services/yogkulam.api";

interface CourseCardProps {
    course: MyCourseItem;
    progress?: number;
    status?: "active" | "completed" | "expiring";
    showMeta?: boolean;
}

export default function CourseCard({
    course,
    progress,
    status = "active",
    showMeta = true,
}: CourseCardProps) {

    const {
        id,
        course_name,
        course_slug,
        category_name,
        course_image,
        total_classes,
        teachers,
        course_validity,
        enrollment_allotted,
        course_type,
        language,
        certificate,
    } = course;

    const instructor = teachers?.[0]?.teacher_name ?? "Instructor";

    const getStatusConfig = () => {
        switch (status) {
            case "completed":
                return { label: "Completed", color: "success" };
            case "expiring":
                return { label: "Expiring Soon", color: "warning" };
            default:
                return { label: "Active", color: "info" };
        }
    };

    const statusConfig = getStatusConfig();

    return (
        <div className="group flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

            {/* Image Section */}
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <img
                    src={
                        course_image ||
                        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
                    }
                    alt={course_name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Status */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                    <Badge size="sm" color={statusConfig.color as any} variant="solid">
                        {statusConfig.label}
                    </Badge>

                    {course_type && (
                        <Badge size="sm" color="info" variant="light">
                            {course_type}
                        </Badge>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow space-y-4">

                {/* Category */}
                {category_name && (
                    <span className="text-xs font-semibold text-brand-500 uppercase tracking-wide">
                        {category_name}
                    </span>
                )}

                {/* Title */}
                <h3
                    className="text-lg font-bold text-gray-800 dark:text-white line-clamp-2"
                    title={course_name}
                >
                    {course_name}
                </h3>

                {/* Instructor + Classes */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                    {total_classes && (
                        <div className="flex items-center gap-1">
                            <VideoIcon className="w-4 h-4 text-brand-500" />
                            {total_classes} Classes
                        </div>
                    )}

                    <div className="flex items-center gap-1">
                        <UserCircleIcon className="w-4 h-4 text-brand-500" />
                        <span className="truncate max-w-[120px]">
                            {instructor}
                        </span>
                    </div>
                </div>

                {/* Progress */}
                {typeof progress === "number" && (
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">Progress</span>
                            <span className="font-medium">{progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className="h-2 bg-brand-500 rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* Meta Info */}
                {showMeta && (
                    <div className="text-xs text-gray-500 space-y-1 border-t pt-3 dark:border-gray-800">
                        {enrollment_allotted && (
                            <div>
                                <span className="text-gray-400">Enrolled:</span>{" "}
                                {new Date(enrollment_allotted).toLocaleDateString()}
                            </div>
                        )}
                        {course_validity && (
                            <div>
                                <span className="text-gray-400">Validity:</span>{" "}
                                {course_validity}
                            </div>
                        )}
                        {language && (
                            <div>
                                <span className="text-gray-400">Language:</span>{" "}
                                {language}
                            </div>
                        )}
                        {certificate === "1" && (
                            <div className="text-success-600 font-medium">
                                Certificate Available
                            </div>
                        )}
                    </div>
                )}

                {/* CTA */}
                <Link
                    to={`/courses/${course_slug || id}`}
                    className="mt-auto"
                >
                    <Button className="w-full">
                        Continue Learning
                    </Button>
                </Link>

            </div>
        </div>
    );
}