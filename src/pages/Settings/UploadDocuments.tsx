import PageMeta from "../../components/common/PageMeta";
import Label from "../../components/form/Label";
import Select from "../../components/form/Select";

export default function UploadDocuments() {
    const documentTypes = [
        { value: "id_proof", label: "ID Proof (Aadhar/Passport/License)" },
        { value: "address_proof", label: "Address Proof" },
        { value: "previous_certificate", label: "Previous Certifications" },
        { value: "other", label: "Other Document" }
    ];

    return (
        <>
            <PageMeta title="Upload Documents" description="Upload verification and supporting documents" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 lg:p-8 max-w-3xl mx-auto mt-6">
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">Verification Documents</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Securely upload necessary documents for your account and course verification.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload Form */}
                    <div>
                        <form className="space-y-6">
                            <div>
                                <Label htmlFor="document-type">Document Type</Label>
                                <Select
                                    options={documentTypes}
                                    defaultValue="id_proof"
                                    className="mt-1"
                                    onChange={(val) => console.log(val)}
                                />
                            </div>

                            <div>
                                <Label>Upload File</Label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group">
                                    <div className="space-y-2 text-center">
                                        <svg className="mx-auto h-12 w-12 text-gray-400 group-hover:text-brand-500 transition-colors" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <div className="flex text-sm text-gray-600 dark:text-gray-400 justify-center">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-brand-500 hover:text-brand-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-500">
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            PNG, JPG, PDF up to 10MB
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input id="consent" name="consent" type="checkbox" className="focus:ring-brand-500 h-4 w-4 text-brand-600 border-gray-300 rounded" />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="consent" className="font-medium text-gray-700 dark:text-gray-300">I consent to secure processing</label>
                                    <p className="text-gray-500 dark:text-gray-400">Your documents are encrypted and only used for verification purposes.</p>
                                </div>
                            </div>

                            <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors">
                                Securely Upload Document
                            </button>
                        </form>
                    </div>

                    {/* Uploaded Documents List */}
                    <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
                        <h3 className="font-semibold text-gray-800 dark:text-white/90 mb-4">Your Uploaded Documents</h3>

                        <div className="space-y-4">
                            {/* Document Item */}
                            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400 rounded-lg">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm text-gray-800 dark:text-white/90">Aadhar_Card_Front.jpg</p>
                                        <p className="text-xs text-gray-500">ID Proof • Uploaded on Oct 24, 2023</p>
                                    </div>
                                </div>
                                <button className="p-2 text-gray-400 hover:text-error-500 transition-colors" title="Delete">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>

                            {/* Pending Document Item */}
                            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm opacity-70">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400 rounded-lg">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm text-gray-800 dark:text-white/90">Previous_Certificate.pdf</p>
                                        <p className="text-xs text-gray-500">Verification Pending • A few seconds ago</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    <button className="p-2 text-gray-400 hover:text-error-500 transition-colors" title="Cancel Upload/Delete">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
