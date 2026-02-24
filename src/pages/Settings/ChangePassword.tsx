import { useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import { apiService } from "../../services/yogkulam.api";
import Alert from "../../components/ui/alert/Alert";

export default function ChangePassword() {
    const [formData, setFormData] = useState({
        current_password: "",
        new_password: "",
        new_password_confirmation: ""
    });
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState<{ variant: "success" | "error"; title: string; message: string } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        const key = id.replace(/-/g, "_") as keyof typeof formData;
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setAlert(null);

        if (!formData.current_password || !formData.new_password || !formData.new_password_confirmation) {
            setAlert({ variant: "error", title: "Missing Fields", message: "Please fill in all password fields." });
            return;
        }

        if (formData.new_password.length < 8) {
            setAlert({ variant: "error", title: "Invalid Password", message: "New password must be at least 8 characters long." });
            return;
        }

        if (formData.new_password !== formData.new_password_confirmation) {
            setAlert({ variant: "error", title: "Mismatch", message: "New password and confirmation do not match." });
            return;
        }

        setLoading(true);
        try {
            const data = new FormData();
            data.append("current_password", formData.current_password);
            data.append("new_password", formData.new_password);
            data.append("new_password_confirmation", formData.new_password_confirmation);

            const response = await apiService.changePassword(data);
            if (response.success) {
                setAlert({ variant: "success", title: "Success", message: response.message || "Password updated successfully." });
                setFormData({ current_password: "", new_password: "", new_password_confirmation: "" });
            } else {
                setAlert({ variant: "error", title: "Error", message: response.message || "Failed to update password." });
            }
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || "An unexpected error occurred. Please try again.";
            setAlert({ variant: "error", title: "Failed", message: errorMessage });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <PageMeta title="Change Password" description="Update your account password" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 lg:p-8 max-w-2xl mx-auto mt-6">
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">Change Password</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Ensure your account uses a long, random password to stay secure.
                    </p>
                </div>

                {alert && (
                    <div className="mb-6">
                        <Alert variant={alert.variant} title={alert.title} message={alert.message} />
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input
                            id="current-password"
                            type="password"
                            placeholder="Enter current password"
                            className="mt-1"
                            value={formData.current_password}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>

                    <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input
                            id="new-password"
                            type="password"
                            placeholder="Enter new password"
                            className="mt-1"
                            value={formData.new_password}
                            onChange={handleChange}
                            disabled={loading}
                        />
                        <p className="text-xs text-gray-500 mt-2">Password must be at least 8 characters long and contain a mix of letters, numbers, and symbols.</p>
                    </div>

                    <div>
                        <Label htmlFor="new-password-confirmation">Confirm New Password</Label>
                        <Input
                            id="new-password-confirmation"
                            type="password"
                            placeholder="Confirm your new password"
                            className="mt-1"
                            value={formData.new_password_confirmation}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`px-5 py-2.5 rounded-lg bg-brand-500 font-medium text-white hover:bg-brand-600 transition-colors shadow-sm ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                        <button
                            type="button"
                            disabled={loading}
                            onClick={() => setFormData({ current_password: "", new_password: "", new_password_confirmation: "" })}
                            className="px-5 py-2.5 rounded-lg border border-gray-200 bg-white font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors shadow-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
