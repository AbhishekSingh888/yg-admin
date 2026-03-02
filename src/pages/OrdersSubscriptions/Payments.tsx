import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService, TransactionItem } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";

export default function Payments() {
    const [transactions, setTransactions] = useState<TransactionItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await apiService.getTransaction();
                if (res.success) {
                    setTransactions(res.data);
                } else {
                    setError(res.message || "Failed to fetch transactions");
                }
            } catch (err) {
                setError("An error occurred while fetching transactions");
            } finally {
                setIsLoading(false);
            }
        };
        fetchTransactions();
    }, []);

    return (
        <>
            <PageMeta title="Payment & Invoice" description="View your payments and invoices" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Payment & Invoice</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Review your payment history and download invoices here.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading transactions...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : transactions.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No payment history found.</div>
                ) : (
                    <div className="max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
                        <Table>
                            <TableHeader className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                                <TableRow>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Transaction / Order ID
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Date
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Amount
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Method
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                    <TableCell isHeader className="py-3 px-4 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {transactions.map((tx) => (
                                    <TableRow key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                                        <TableCell className="py-4 px-4">
                                            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                {tx.transaction_id || tx.order_number}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {tx.payment_date ? new Date(tx.payment_date).toLocaleDateString() : 'N/A'}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                            {tx.currency === 'INR' ? '₹' : (tx.currency || '₹')} {Number(tx.amount).toFixed(2)}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            {tx.payment_method || "N/A"}
                                        </TableCell>
                                        <TableCell className="py-4 px-4 text-gray-500 text-theme-sm dark:text-gray-400">
                                            <Badge
                                                size="sm"
                                                color={
                                                    tx.payment_status?.toLowerCase() === "completed" || tx.payment_status?.toLowerCase() === "success"
                                                        ? "success"
                                                        : tx.payment_status?.toLowerCase() === "pending"
                                                            ? "warning"
                                                            : "error"
                                                }
                                            >
                                                {tx.payment_status || "Unknown"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-4 px-4">
                                            <a
                                                href={`https://yogkulam.com/invoice/${tx.order_number}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex py-1.5 px-3 text-xs font-semibold rounded-lg text-brand-600 bg-brand-50 hover:bg-brand-100 dark:text-brand-400 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 transition-colors"
                                            >
                                                View Invoice
                                            </a>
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
