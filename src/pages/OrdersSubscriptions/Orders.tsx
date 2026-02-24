import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, OrderItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";

export default function Orders() {
    const [orders, setOrders] = useState<OrderItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await apiService.getOrderList();
                if (res.success) {
                    setOrders(res.data);
                } else {
                    setError(res.message || "Failed to fetch orders");
                }
            } catch (err) {
                setError("An error occurred while fetching orders");
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrders();
    }, []);

    return (
        <>
            <PageMeta title="Orders" description="View your order history" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Orders History</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            A complete list of your past orders.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading orders...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : orders.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No orders found.</div>
                ) : (
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Order ID
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Date
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Amount
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Payment Method
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {orders.map((order) => (
                                    <TableRow key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                        <TableCell className="py-4 px-4">
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                {order.order_id}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {new Date(order.created_at).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                            {order.currency === 'INR' ? '₹' : order.currency} {order.amount.toFixed(2)}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {order.payment_method || "N/A"}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            <Badge
                                                size="sm"
                                                color={
                                                    order.status === "Paid" || order.status === "Success"
                                                        ? "success"
                                                        : order.status === "Pending"
                                                            ? "warning"
                                                            : "error"
                                                }
                                            >
                                                {order.status}
                                            </Badge>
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
