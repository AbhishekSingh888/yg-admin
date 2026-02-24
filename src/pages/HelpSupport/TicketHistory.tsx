import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, TicketItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";

export default function TicketHistory() {
    const [tickets, setTickets] = useState<TicketItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const res = await apiService.getTickets();
                if (res.success) {
                    setTickets(res.data);
                } else {
                    setError(res.message || "Failed to fetch support tickets");
                }
            } catch (err) {
                setError("An error occurred while fetching your tickets");
            } finally {
                setIsLoading(false);
            }
        };
        fetchTickets();
    }, []);

    const getStatusColor = (status: string) => {
        const lowercaseStatus = status?.toLowerCase() || '';
        if (lowercaseStatus === 'open' || lowercaseStatus === 'pending') return 'warning';
        if (lowercaseStatus === 'in progress' || lowercaseStatus === 'active') return 'info';
        if (lowercaseStatus === 'resolved' || lowercaseStatus === 'closed') return 'success';
        return 'error';
    };

    return (
        <>
            <PageMeta title="Support Tickets" description="View and manage your support tickets" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Support Tickets</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Track the status of your inquiries and communications with our support team.
                        </p>
                    </div>
                    <div>
                        <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors shadow-theme-xs">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                            New Ticket
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-12 text-center text-gray-500">Loading your tickets...</div>
                ) : error ? (
                    <div className="p-12 text-center text-error-500">{error}</div>
                ) : tickets.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800/30">
                        <div className="w-16 h-16 bg-brand-50 dark:bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-800 dark:text-white/90 mb-2">No support tickets</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm max-w-sm mx-auto">
                            You haven't submitted any support tickets yet. Need help? Create a new ticket and we'll assist you.
                        </p>
                    </div>
                ) : (
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Ticket ID
                                    </TableCell>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Subject
                                    </TableCell>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Created On
                                    </TableCell>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400">
                                        Type
                                    </TableCell>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                    <TableCell isHeader className="py-4 px-5 font-medium text-gray-500 text-end text-theme-xs dark:text-gray-400 overflow-hidden">
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {tickets.map((ticket, idx) => (
                                    <TableRow key={ticket.id || idx} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                        <TableCell className="py-4 px-5">
                                            <p className="font-semibold text-gray-800 text-theme-sm dark:text-white/90">
                                                #{ticket.id}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-5">
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90 line-clamp-1 max-w-[200px] md:max-w-xs lg:max-w-md" title={ticket.subject}>
                                                {ticket.subject}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1 line-clamp-1 max-w-[200px] md:max-w-xs lg:max-w-md">
                                                Last updated {ticket.updated_at ? new Date(ticket.updated_at).toLocaleDateString() : 'recently'}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-5 text-gray-500 text-theme-sm dark:text-gray-400 whitespace-nowrap">
                                            {ticket.created_at ? new Date(ticket.created_at).toLocaleDateString() : new Date().toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="py-4 px-5 text-center">
                                            <span className="text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded whitespace-nowrap">
                                                {(ticket as any).type || 'Support'}
                                            </span>
                                        </TableCell>
                                        <TableCell className="py-4 px-5 text-gray-500 text-theme-sm dark:text-gray-400">
                                            <Badge
                                                size="sm"
                                                color={getStatusColor(ticket.status || 'open')}
                                            >
                                                {ticket.status || 'Open'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-4 px-5 text-end">
                                            <button className="text-brand-500 hover:text-brand-700 font-medium text-sm transition-colors py-1.5 px-3 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-500/10">
                                                View Thread
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>
        </>
    );
}
