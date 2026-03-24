import { useEffect, useState } from "react";
import { useModal } from "../../../hooks/useModal";
import { Modal } from "../../../components/ui/modal";
import Button from "../../../components/ui/button/Button";
import Input from "../../../components/form/input/InputField";
import Label from "../../../components/form/Label";
import Select from "../../../components/form/Select";
import { apiService, BillingAddress } from "../../../services/yogkulam.api";
import { PencilIcon, PlusIcon } from "../../../icons";

// ─── API response shape (actual shape returned by the server) ───────────────
interface BillingAddressApiItem {
    id: number;
    country: string;
    full_name: string;
    mobile: string;
    email: string;
    pin_code: string;
    address: string;
    area: string;
    landmark: string;
    city: string;
    state: string;
    created_at?: string;
    updated_at?: string;
    // nested relation objects (actual field names from the API)
    countries?: { id: number; name: string };
    states?: { state_id: number; name: string };
    citys?: { id: number; name: string };
}

// Map the raw API item → our BillingAddress interface
function mapApiBillingAddress(item: BillingAddressApiItem): BillingAddress {
    return {
        id: item.id,
        country: item.country,
        full_name: item.full_name,
        mobile: item.mobile,
        email: item.email,
        pin_code: item.pin_code,
        address: item.address,
        area: item.area,
        landmark: item.landmark,
        city: item.city,
        state: item.state,
        // resolve display names from nested objects
        country_name: item.countries?.name ?? "",
        state_name: item.states?.name ?? "",
        city_name: item.citys?.name ?? "",
    };
}

export default function UserBillingAddressCard() {
    const { isOpen, openModal, closeModal } = useModal();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [billingAddress, setBillingAddress] = useState<BillingAddress | null>(null);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const [countries, setCountries] = useState<any[]>([]);
    const [states, setStates] = useState<any[]>([]);
    const [cities, setCities] = useState<any[]>([]);

    const [formData, setFormData] = useState<BillingAddress>({
        id: "",
        country: "",
        full_name: "",
        mobile: "",
        email: "",
        pin_code: "",
        address: "",
        area: "",
        landmark: "",
        city: "",
        state: "",
    });

    const [errors, setErrors] = useState<Record<string, string[]>>({});

    // ── fetch helpers ────────────────────────────────────────────────────────

    const fetchBillingAddress = async () => {
        try {
            const response = await apiService.getBillingAddress();
            if (response.success && response.data) {
                // API returns an array — take the first element
                const raw: BillingAddressApiItem = Array.isArray(response.data)
                    ? response.data[0]
                    : response.data;

                if (!raw) {
                    setBillingAddress(null);
                    return;
                }

                const mapped = mapApiBillingAddress(raw);
                setBillingAddress(mapped);
                setFormData(mapped);

                if (mapped.country) fetchStates(mapped.country);
                if (mapped.state) fetchCities(mapped.state);
            }
        } catch (error) {
            console.error("Failed to fetch billing address:", error);
        } finally {
            setFetching(false);
        }
    };

    const fetchCountries = async () => {
        try {
            const response = await apiService.getCountries();
            if (response.success) setCountries(response.data);
        } catch (error) {
            console.error("Failed to fetch countries:", error);
        }
    };

    const fetchStates = async (countryId: string | number) => {
        try {
            const response = await apiService.getStatesByCountryId(countryId);
            if (response.success) setStates(response.data);
        } catch (error) {
            console.error("Failed to fetch states:", error);
        }
    };

    const fetchCities = async (stateId: string | number) => {
        try {
            const response = await apiService.getCitiesByStateId(stateId);
            if (response.success) setCities(response.data);
        } catch (error) {
            console.error("Failed to fetch cities:", error);
        }
    };

    useEffect(() => {
        fetchBillingAddress();
        fetchCountries();
    }, []);

    // ── form handlers ────────────────────────────────────────────────────────

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            const newErrors = { ...errors };
            delete newErrors[name];
            setErrors(newErrors);
        }
    };

    const handleCountryChange = (value: string) => {
        setFormData((prev) => ({ ...prev, country: value, state: "", city: "" }));
        setStates([]);
        setCities([]);
        fetchStates(value);
    };

    const handleStateChange = (value: string) => {
        setFormData((prev) => ({ ...prev, state: value, city: "" }));
        setCities([]);
        fetchCities(value);
    };

    const handleCityChange = (value: string) => {
        setFormData((prev) => ({ ...prev, city: value }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage(null);
        try {
            const response = await apiService.addUpdateBillingAddress(formData);
            if (response.success) {
                setMessage({ type: "success", text: response.message || "Billing address updated successfully" });
                fetchBillingAddress();
                setTimeout(() => {
                    closeModal();
                    setMessage(null);
                }, 2000);
            } else if (response.errors) {
                setErrors(response.errors);
                setMessage({ type: "error", text: "Please fix the errors in the form" });
            } else {
                setMessage({ type: "error", text: response.message || "Failed to update billing address" });
            }
        } catch (error: any) {
            console.error("Error saving billing address:", error);
            if (error.response?.data?.errors) setErrors(error.response.data.errors);
            setMessage({ type: "error", text: "An error occurred while saving" });
        } finally {
            setLoading(false);
        }
    };

    // ── loading skeleton ─────────────────────────────────────────────────────

    if (fetching) {
        return (
            <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6 animate-pulse">
                <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded"></div>
                    <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded"></div>
                </div>
            </div>
        );
    }

    // ── render ───────────────────────────────────────────────────────────────

    return (
        <>
            <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                            Billing Address
                        </h4>

                        {billingAddress ? (
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                                <div>
                                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                        Full Name
                                    </p>
                                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                        {billingAddress.full_name}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                        Contact Details
                                    </p>
                                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                        {billingAddress.mobile}
                                        <br />
                                        {billingAddress.email}
                                    </p>
                                </div>

                                <div className="lg:col-span-2">
                                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                        Address
                                    </p>
                                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                        {billingAddress.address}, {billingAddress.area}
                                        {billingAddress.landmark && `, near ${billingAddress.landmark}`}
                                        <br />
                                        {/* Use resolved display names (city_name etc.) with ID fallback */}
                                        {billingAddress.city_name || billingAddress.city},{" "}
                                        {billingAddress.state_name || billingAddress.state},{" "}
                                        {billingAddress.country_name || billingAddress.country} -{" "}
                                        {billingAddress.pin_code}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                No billing address added yet.
                            </p>
                        )}
                    </div>

                    <Button
                        size="sm"
                        variant="outline"
                        onClick={openModal}
                        className="w-full lg:w-auto"
                        startIcon={
                            billingAddress ? (
                                <PencilIcon className="size-5" />
                            ) : (
                                <PlusIcon className="size-5" />
                            )
                        }
                    >
                        {billingAddress ? "Edit" : "Add Address"}
                    </Button>
                </div>
            </div>

            <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
                <div className="relative w-full p-4 overflow-y-auto bg-white no-scrollbar rounded-3xl dark:bg-gray-900 lg:p-11">
                    <div className="px-2 pr-14">
                        <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
                            {billingAddress ? "Edit Billing Address" : "Add Billing Address"}
                        </h4>
                        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
                            Update your billing details for orders and invoices.
                        </p>
                    </div>
                    <form onSubmit={handleSave} className="flex flex-col">
                        <div className="px-2 max-h-[450px] overflow-y-auto custom-scrollbar">
                            {message && (
                                <div
                                    className={`p-3 mb-4 text-sm rounded-lg ${
                                        message.type === "success"
                                            ? "bg-success-50 text-success-700"
                                            : "bg-error-50 text-error-700"
                                    }`}
                                >
                                    {message.text}
                                </div>
                            )}
                            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                                <div className="lg:col-span-2">
                                    <Label>Full Name</Label>
                                    <Input
                                        type="text"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleInputChange}
                                        placeholder="Enter full name"
                                        error={!!errors.full_name}
                                        hint={errors.full_name?.[0]}
                                    />
                                </div>

                                <div>
                                    <Label>Mobile</Label>
                                    <Input
                                        type="text"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleInputChange}
                                        placeholder="Enter mobile number"
                                        error={!!errors.mobile}
                                        hint={errors.mobile?.[0]}
                                    />
                                </div>

                                <div>
                                    <Label>Email</Label>
                                    <Input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter email address"
                                        error={!!errors.email}
                                        hint={errors.email?.[0]}
                                    />
                                </div>

                                <div className="lg:col-span-2">
                                    <Label>Address</Label>
                                    <Input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        placeholder="House No, Street, etc."
                                        error={!!errors.address}
                                        hint={errors.address?.[0]}
                                    />
                                </div>

                                <div>
                                    <Label>Area</Label>
                                    <Input
                                        type="text"
                                        name="area"
                                        value={formData.area}
                                        onChange={handleInputChange}
                                        placeholder="Area / Locality"
                                        error={!!errors.area}
                                        hint={errors.area?.[0]}
                                    />
                                </div>

                                <div>
                                    <Label>Landmark</Label>
                                    <Input
                                        type="text"
                                        name="landmark"
                                        value={formData.landmark}
                                        onChange={handleInputChange}
                                        placeholder="Nearby landmark"
                                        error={!!errors.landmark}
                                        hint={errors.landmark?.[0]}
                                    />
                                </div>

                                <div>
                                    <Label>Country</Label>
                                    <Select
                                        options={countries.map((c) => ({
                                            value: c.id.toString(),
                                            label: c.name,
                                        }))}
                                        onChange={handleCountryChange}
                                        defaultValue={formData.country?.toString()}
                                        placeholder="Select Country"
                                    />
                                    {errors.country && (
                                        <p className="mt-1.5 text-xs text-error-500">{errors.country[0]}</p>
                                    )}
                                </div>

                                <div>
                                    <Label>State</Label>
                                    <Select
                                        options={states.map((s) => ({
                                            value: s.id.toString(),
                                            label: s.name,
                                        }))}
                                        onChange={handleStateChange}
                                        defaultValue={formData.state?.toString()}
                                        placeholder="Select State"
                                    />
                                    {errors.state && (
                                        <p className="mt-1.5 text-xs text-error-500">{errors.state[0]}</p>
                                    )}
                                </div>

                                <div>
                                    <Label>City</Label>
                                    <Select
                                        options={cities.map((c) => ({
                                            value: c.id.toString(),
                                            label: c.name,
                                        }))}
                                        onChange={handleCityChange}
                                        defaultValue={formData.city?.toString()}
                                        placeholder="Select City"
                                    />
                                    {errors.city && (
                                        <p className="mt-1.5 text-xs text-error-500">{errors.city[0]}</p>
                                    )}
                                </div>

                                <div>
                                    <Label>Pin Code</Label>
                                    <Input
                                        type="text"
                                        name="pin_code"
                                        value={formData.pin_code}
                                        onChange={handleInputChange}
                                        placeholder="6 digit PIN code"
                                        error={!!errors.pin_code}
                                        hint={errors.pin_code?.[0]}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
                            <Button size="sm" variant="outline" onClick={closeModal} type="button">
                                Close
                            </Button>
                            <Button size="sm" type="submit" disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                </div>
            </Modal>
        </>
    );
}