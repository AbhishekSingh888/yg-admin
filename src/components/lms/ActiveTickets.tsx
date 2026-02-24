import { useEffect, useState } from "react";
import { apiService, TicketItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

export default function ActiveTickets() {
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
                    setError(res.message || "Failed to fetch tickets");
                }
            } catch (err) {
                setError("An error occurred while fetching tickets");
            } finally {
                setIsLoading(false);
            }
        };
        fetchTickets();
    }, []);

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
            <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Active Support Tickets
                    </h3>
                </div>
            </div>

            {isLoading ? (
                <div className="p-4 text-center">Loading tickets...</div>
            ) : error ? (
                <div className="p-4 text-red-500 text-center">{error}</div>
            ) : tickets.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No active tickets</div>
            ) : (
                <div className="max-w-full overflow-x-auto">
                    <Table>
                        <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
                            <TableRow>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Ticket ID / Subject
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Priority
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Status
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Updated
                                </TableCell>
                            </TableRow>
                        </TableHeader>

                        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {tickets.slice(0, 5).map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="py-3">
                                        <div>
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                #{item.id} - {item.subject}
                                            </p>
                                            <span className="text-gray-500 text-theme-xs dark:text-gray-400 line-clamp-1">
                                                {item.description}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        <Badge
                                            size="sm"
                                            color={
                                                item.priority === "High"
                                                    ? "error"
                                                    : item.priority === "Medium"
                                                        ? "warning"
                                                        : "primary"
                                            }
                                        >
                                            {item.priority || "Low"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        <Badge
                                            size="sm"
                                            color={
                                                item.status === "Closed"
                                                    ? "success"
                                                    : item.status === "Open"
                                                        ? "warning"
                                                        : "primary"
                                            }
                                        >
                                            {item.status || "Open"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {new Date(item.updated_at).toLocaleDateString()}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
