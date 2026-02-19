import { Activity } from "../../services/users.api";

interface UserActivityCardProps {
    activities?: Activity[];
}

export default function UserActivityCard({ activities }: UserActivityCardProps) {
    return (
        <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <h4 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                Login Activity
            </h4>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-100 dark:border-white/5">
                            <th className="pb-3 text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Time</th>
                            <th className="pb-3 text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Location</th>
                            <th className="pb-3 text-xs font-medium text-gray-500 uppercase dark:text-gray-400">IP</th>
                            <th className="pb-3 text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Message</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                        {activities && activities.length > 0 ? (
                            activities.map((activity) => (
                                <tr key={activity.id}>
                                    <td className="py-4 text-sm text-gray-800 dark:text-white/90">{activity.loggedin_at}</td>
                                    <td className="py-4 text-sm text-gray-500 dark:text-gray-400">{activity.location}</td>
                                    <td className="py-4 text-sm text-gray-500 dark:text-gray-400">{activity.ip}</td>
                                    <td className="py-4 text-sm text-gray-500 dark:text-gray-400">{activity.message}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="py-4 text-sm text-center text-gray-500">No activities found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
