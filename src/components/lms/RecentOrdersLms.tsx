import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiService, OrderItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

export default function RecentOrdersLms() {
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
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
            <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Recent Orders
                    </h3>
                </div>
            </div>

            {isLoading ? (
                <div className="p-4 text-center">Loading orders...</div>
            ) : error ? (
                <div className="p-4 text-red-500 text-center">{error}</div>
            ) : orders.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No recent orders</div>
            ) : (
                <div className="max-w-full overflow-x-auto">
                    <Table>
                        <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
                            <TableRow>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Order ID
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Date
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Amount
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                    Status
                                </TableCell>
                                <TableCell isHeader className="py-3 font-medium text-gray-500 text-end text-theme-xs dark:text-gray-400">
                                    Action
                                </TableCell>
                            </TableRow>
                        </TableHeader>

                        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {orders.slice(0, 5).map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="py-3">
                                        <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                            {order.order_number}
                                        </p>
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {new Date(order.date).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {order.currency === 'INR' ? '₹' : order.currency} {Number(order.total_amount).toFixed(2)}
                                    </TableCell>
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        <Badge
                                            size="sm"
                                            color={
                                                order.payment_status === "Paid" || order.payment_status === "Success"
                                                    ? "success"
                                                    : order.payment_status === "Pending"
                                                        ? "warning"
                                                        : "error"
                                            }
                                        >
                                            {order.payment_status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-3 text-end">
                                        <Link
                                            to={`/order-detail/${order.order_number}`}
                                            className="inline-flex py-1.5 px-3 text-xs font-semibold rounded-lg text-brand-600 bg-brand-50 hover:bg-brand-100 dark:text-brand-400 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 transition-colors"
                                        >
                                            View
                                        </Link>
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
