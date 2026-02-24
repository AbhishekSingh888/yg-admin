import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import UserBillingAddressCard from "../Profile/UserProfile/UserBillingAddressCard";

export default function AddressBook() {
    return (
        <>
            <PageMeta title="Address Book" description="Manage your delivery and billing addresses" />
            <PageBreadcrumb pageTitle="Address Book" />
            <div className="space-y-6">
                <UserBillingAddressCard />

                {/* Shipping Addresses Section (Placeholder for future use) */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 lg:p-8">
                    <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 dark:border-gray-800 pb-5">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">Shipping Addresses</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Manage your saved addresses for shipping physical materials.
                            </p>
                        </div>
                        <div>
                            <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors shadow-sm cursor-not-allowed opacity-50">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                                Add Shipping Address
                            </button>
                        </div>
                    </div>

                    <p className="text-sm text-center py-10 text-gray-500 dark:text-gray-400">
                        Shipping address capability coming soon. Please use Billing Address for enrollment details.
                    </p>
                </div>
            </div>
        </>
    );
}
