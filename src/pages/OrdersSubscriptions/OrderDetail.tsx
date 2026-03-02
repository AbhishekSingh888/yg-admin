import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { apiService, OrderDetailDataResponse } from "../../services/yogkulam.api";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";

const MoveLeftIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /><path d="M9 12h12" /></svg>
);

const PrinterIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>
);

export default function OrderDetail() {
    const { id } = useParams<{ id: string }>();
    const [orderDetail, setOrderDetail] = useState<OrderDetailDataResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        const fetchOrderDetail = async () => {
            setIsLoading(true);
            try {
                const res = await apiService.getOrderDetail(id);
                if (res.success) {
                    setOrderDetail(res);
                } else {
                    setError(res.message || "Failed to fetch order details");
                }
            } catch (err) {
                setError("An error occurred while fetching order details");
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrderDetail();
    }, [id]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            <PageMeta title="Order Receipt" description="View order details and receipt" />

            <div className="mb-6 flex items-center justify-between no-print">
                <Link to="/orders" className="flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                    <MoveLeftIcon className="mr-2 h-4 w-4" />
                    Back to Orders
                </Link>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
                >
                    <PrinterIcon className="h-4 w-4" />
                    Print Receipt
                </button>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/3 shadow-sm print:shadow-none print:border-none">
                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading order receipt...</div>
                ) : error ? (
                    <div className="p-8 text-center text-error-500">{error}</div>
                ) : !orderDetail ? (
                    <div className="p-8 text-center text-gray-500">Order details not found.</div>
                ) : (
                    <div className="flex flex-col gap-8">
                        {/* Header / Invoice Title */}
                        <div className="flex flex-col md:flex-row justify-between border-b border-gray-200 pb-6 dark:border-gray-700">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Order Receipt</h2>
                                <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">
                                    Order ID: <span className="font-semibold text-gray-800 dark:text-white/90">{orderDetail.orderdata?.order_number}</span>
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Date: <span className="font-semibold text-gray-800 dark:text-white/90">{orderDetail.orderdata?.date}</span>
                                </p>
                            </div>
                            <div className="mt-4 md:mt-0 text-left md:text-right">
                                <Badge
                                    size="md"
                                    color={
                                        orderDetail.order_payment_status?.toLowerCase().includes("full") || orderDetail.orderdata?.payment_status === "success"
                                            ? "success"
                                            : "warning"
                                    }
                                >
                                    {orderDetail.order_payment_status || orderDetail.orderdata?.payment_status}
                                </Badge>
                                <p className="text-sm text-gray-500 mt-2 dark:text-gray-400">
                                    Invoice No: <span className="font-medium text-gray-800 dark:text-white/90">{orderDetail.orderdata?.invoice_id}</span>
                                </p>
                            </div>
                        </div>

                        {/* Addresses */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Company Details */}
                            <div className="rounded-xl bg-gray-50 p-5 dark:bg-gray-800/50">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3 dark:text-gray-400">Billed From</h3>
                                <p className="font-medium text-gray-800 dark:text-white/90 text-lg mb-1">{orderDetail.companydetail?.name}</p>
                                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                    <p>{orderDetail.companydetail?.address}</p>
                                    <p>{orderDetail.companydetail?.city}, {orderDetail.companydetail?.state} - {orderDetail.companydetail?.pincode}</p>
                                    <p>{orderDetail.companydetail?.country}</p>
                                    <p className="mt-2 text-gray-500 dark:text-gray-400">Email: {orderDetail.companydetail?.email}</p>
                                    <p className="text-gray-500 dark:text-gray-400">Phone: {orderDetail.companydetail?.contact}</p>
                                </div>
                            </div>

                            {/* Student Details */}
                            <div className="rounded-xl bg-gray-50 p-5 dark:bg-gray-800/50">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3 dark:text-gray-400">Billed To</h3>
                                <p className="font-medium text-gray-800 dark:text-white/90 text-lg mb-1">{orderDetail.studentdetail?.name}</p>
                                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                    {orderDetail.studentdetail?.address && <p>{orderDetail.studentdetail.address}</p>}
                                    <p>{orderDetail.studentdetail?.city}, {orderDetail.studentdetail?.state} - {orderDetail.studentdetail?.pincode}</p>
                                    <p>{orderDetail.studentdetail?.country}</p>
                                    <p className="mt-2 text-gray-500 dark:text-gray-400">Email: {orderDetail.studentdetail?.email}</p>
                                    <p className="text-gray-500 dark:text-gray-400">Phone: {orderDetail.studentdetail?.contact}</p>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="mt-4 border border-gray-200 rounded-xl overflow-hidden dark:border-gray-700">
                            <Table>
                                <TableHeader className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
                                    <TableRow>
                                        <TableCell isHeader className="py-3 px-4 font-semibold text-gray-700 text-start dark:text-gray-300">
                                            Item Details
                                        </TableCell>
                                        <TableCell isHeader className="py-3 px-4 font-semibold text-gray-700 text-end dark:text-gray-300">
                                            Amount
                                        </TableCell>
                                    </TableRow>
                                </TableHeader>
                                <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {orderDetail.data?.map((item, index) => (
                                        <TableRow key={index} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50">
                                            <TableCell className="py-4 px-4">
                                                <p className="font-medium text-gray-800 dark:text-white/90 text-base">
                                                    {item.course_name || item.subscription_name}
                                                </p>
                                                <div className="flex gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                    {item.category_name && <span>{item.category_name} &bull;</span>}
                                                    {item.course_type && <span>{item.course_type} &bull;</span>}
                                                    {item.program_name && <span>{item.program_name}</span>}
                                                </div>
                                                <p className="text-xs text-gray-400 mt-1 dark:text-gray-500">
                                                    Validity: {item.course_validity}
                                                </p>
                                            </TableCell>
                                            <TableCell className="py-4 px-4 text-end">
                                                <p className="font-medium text-gray-800 dark:text-white/90 text-sm">
                                                    {item.currency || '₹'} {Number(item.total_amount).toFixed(2)}
                                                </p>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            {/* Totals */}
                            <div className="bg-gray-50 p-5 border-t border-gray-200 dark:bg-gray-800/50 dark:border-gray-700 flex flex-col md:flex-row justify-end space-y-2 md:space-y-0">
                                <div className="w-full md:w-1/3 space-y-3">
                                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Total Amount:</span>
                                        <span className="font-medium text-gray-800 dark:text-white/90">
                                            {orderDetail.orderdata?.currency || '₹'} {Number(orderDetail.orderdata?.total_amount || 0).toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Amount Paid:</span>
                                        <span className="font-medium text-success-600 dark:text-success-500">
                                            {orderDetail.orderdata?.currency || '₹'} {Number(orderDetail.orderdata?.amount_paid || 0).toFixed(2)}
                                        </span>
                                    </div>
                                    {Number(orderDetail.orderdata?.amount_unpaid) > 0 && (
                                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                            <span>Amount Unpaid:</span>
                                            <span className="font-medium text-error-600 dark:text-error-500">
                                                {orderDetail.orderdata?.currency || '₹'} {Number(orderDetail.orderdata?.amount_unpaid || 0).toFixed(2)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Transactions Table */}
                        {orderDetail.transactions && orderDetail.transactions.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white/90">Transaction Payment Details</h3>
                                <div className="border border-gray-200 rounded-xl overflow-hidden dark:border-gray-700">
                                    <Table>
                                        <TableHeader className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
                                            <TableRow>
                                                <TableCell isHeader className="py-2.5 px-4 font-medium text-gray-500 text-start text-xs uppercase tracking-wider dark:text-gray-400">
                                                    Transaction ID
                                                </TableCell>
                                                <TableCell isHeader className="py-2.5 px-4 font-medium text-gray-500 text-start text-xs uppercase tracking-wider dark:text-gray-400">
                                                    Date
                                                </TableCell>
                                                <TableCell isHeader className="py-2.5 px-4 font-medium text-gray-500 text-start text-xs uppercase tracking-wider dark:text-gray-400">
                                                    Receipt ID
                                                </TableCell>
                                                <TableCell isHeader className="py-2.5 px-4 font-medium text-gray-500 text-end text-xs uppercase tracking-wider dark:text-gray-400">
                                                    Amount
                                                </TableCell>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                                            {orderDetail.transactions.map((txn, index) => (
                                                <TableRow key={index} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50">
                                                    <TableCell className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                                        {txn.transaction_id}
                                                    </TableCell>
                                                    <TableCell className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                                                        {txn.payment_date}
                                                    </TableCell>
                                                    <TableCell className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                                                        {txn.receipt_id}
                                                    </TableCell>
                                                    <TableCell className="py-3 px-4 text-end font-medium text-gray-800 dark:text-white/90 text-sm">
                                                        {orderDetail.orderdata?.currency || '₹'} {Number(txn.paid_amount).toFixed(2)}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        )}

                        {/* Terms & Conditions */}
                        {orderDetail.invoice_term && (
                            <div className="mt-6 border-t border-gray-200 pt-6 dark:border-gray-700">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {orderDetail.invoice_term_heading || "Terms & Conditions"}
                                </h4>
                                <div
                                    className="text-xs text-gray-500 dark:text-gray-400 prose prose-sm max-w-none dark:prose-invert"
                                    dangerouslySetInnerHTML={{ __html: orderDetail.invoice_term }}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    .no-print {
                        display: none !important;
                    }
                    body * {
                        visibility: hidden;
                    }
                    main {
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    .pt-16 {
                        padding-top: 0 !important;
                    }
                    /* Container handling for printing */
                    #root, .print\\:border-none {
                        visibility: visible !important;
                    }
                    .print\\:border-none *,
                    .flex.flex-col.gap-8 * {
                        visibility: visible !important;
                    }
                    .print\\:border-none {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        padding: 20px !important;
                    }
                }
            `}</style>
        </>
    );
}
