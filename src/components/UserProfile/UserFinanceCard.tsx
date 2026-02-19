import { UserProfileData } from "../../services/users.api";

interface UserFinanceCardProps {
    user?: UserProfileData;
}

export default function UserFinanceCard({ user }: UserFinanceCardProps) {
    return (
        <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <h4 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                Enrollment & Finance
            </h4>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/3">
                    <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 uppercase">Enrolled Course</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white/90">{user?.course_enroll || "None"}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/3">
                    <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 uppercase">Total Paid</p>
                    <p className="text-lg font-bold text-green-600">₹{user?.total_order_amount_paid || "0"}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/3">
                    <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 uppercase">Remaining Balance</p>
                    <p className="text-lg font-bold text-red-500">₹{user?.blance_remaining || "0"}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/3">
                    <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 uppercase">Total Amount</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white/90">₹{user?.total_order_amount || "0"}</p>
                </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
                <div className="px-4 py-2 border border-gray-200 rounded-lg dark:border-gray-700">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Exam Mode: </span>
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{user?.exam_mode || "N/A"}</span>
                </div>
                <div className="px-4 py-2 border border-gray-200 rounded-lg dark:border-gray-700">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Study Mode: </span>
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{user?.study_mode || "N/A"}</span>
                </div>
            </div>
        </div>
    );
}
