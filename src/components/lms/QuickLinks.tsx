import { Link } from "react-router";
import {
    VideoIcon,
    ChatIcon,
    DocsIcon,
    UserIcon,
    GridIcon,
    TaskIcon,
} from "../../icons";

interface QuickLinkItem {
    title: string;
    icon: React.ReactNode;
    href: string;
    color: string;
    bgColor: string;
}

const quickLinks: QuickLinkItem[] = [
    {
        title: "My Courses",
        icon: <GridIcon className="w-5 h-5" />,
        href: "/subscriptions",
        color: "text-brand-500",
        bgColor: "bg-brand-50 dark:bg-brand-500/10",
    },
    {
        title: "Assignments",
        icon: <TaskIcon className="w-5 h-5" />,
        href: "/assignments",
        color: "text-blue-500",
        bgColor: "bg-blue-50 dark:bg-blue-500/10",
    },
    {
        title: "Video History",
        icon: <VideoIcon className="w-5 h-5" />,
        href: "/video-history",
        color: "text-orange-500",
        bgColor: "bg-orange-50 dark:bg-orange-500/10",
    },
    {
        title: "Certificates",
        icon: <DocsIcon className="w-5 h-5" />,
        href: "/certificates",
        color: "text-purple-500",
        bgColor: "bg-purple-50 dark:bg-purple-500/10",
    },
    {
        title: "Support",
        icon: <ChatIcon className="w-5 h-5" />,
        href: "/tickets",
        color: "text-green-500",
        bgColor: "bg-green-50 dark:bg-green-500/10",
    },
    {
        title: "Profile",
        icon: <UserIcon className="w-5 h-5" />,
        href: "/profile",
        color: "text-pink-500",
        bgColor: "bg-pink-50 dark:bg-pink-500/10",
    },
];

export default function QuickLinks() {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-6">
                Quick Actions
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {quickLinks.map((link) => (
                    <Link
                        key={link.title}
                        to={link.href}
                        className="flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/5 border border-transparent hover:border-brand-100 dark:hover:border-brand-500/20 group hover:-translate-y-1 bg-gray-50/50 dark:bg-white/5"
                    >
                        <div className={`w-12 h-12 rounded-2xl ${link.bgColor} flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                            <span className={`${link.color} transition-transform duration-300 group-hover:scale-110`}>{link.icon}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-brand-500 transition-colors">
                            {link.title}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
