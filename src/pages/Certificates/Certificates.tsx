import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";

interface CertificateItem {
    id: number;
    course_id: string;
    course_name: string;
    issue_date: string;
    certificate_url?: string;
    reference_id: string;
}

export default function Certificates() {
    const [certificates, setCertificates] = useState<CertificateItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCertificates = async () => {
            try {
                // If getCertificates is missing from apiService interface, fallback mock
                const res = typeof (apiService as any).getCertificates === 'function'
                    ? await (apiService as any).getCertificates()
                    : { success: true, data: [] };

                if (res.success) {
                    setCertificates(res.data);
                } else {
                    setError(res.message || "Failed to fetch certificates");
                }
            } catch (err) {
                setError("An error occurred while fetching your certificates");
            } finally {
                setIsLoading(false);
            }
        };
        fetchCertificates();
    }, []);

    return (
        <>
            <PageMeta title="My Certificates" description="View and download your course certificates" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 min-h-[calc(100vh-140px)] flex flex-col">
                <div className="flex flex-col gap-2 mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Certificates</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Your achievements and completed course certificates are available here.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-gray-500">Loading your certificates...</div>
                    </div>
                ) : error ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-error-500 text-center">{error}</div>
                    </div>
                ) : certificates.length === 0 ? (
                    <div className="flex-grow flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800/30">
                        <div className="text-center max-w-sm mx-auto p-8">
                            <div className="w-20 h-20 bg-brand-50 dark:bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-500">
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-3">No certificates earned</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-6 font-medium">
                                Complete courses and pass the required assessments to earn your certificates. Your achievements will be displayed here.
                            </p>
                            <a href="/courses" className="inline-flex justify-center rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 shadow-sm transition-colors">
                                Browse Courses
                            </a>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {certificates.map((cert) => (
                            <div key={cert.id} className="relative group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 dark:bg-brand-500/20 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                                <div className="p-6">
                                    <div className="w-12 h-12 bg-brand-50 dark:bg-brand-500/10 rounded-lg flex items-center justify-center text-brand-500 mb-5 border border-brand-100 dark:border-brand-500/20">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                    </div>
                                    <h4 className="font-bold text-gray-900 dark:text-white/95 text-lg mb-2 leading-tight">
                                        {cert.course_name}
                                    </h4>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-6 space-y-1">
                                        <p>Given on: <span className="font-semibold text-gray-700 dark:text-gray-300">{new Date(cert.issue_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span></p>
                                        <p>Certificate-ID: <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">{cert.reference_id || `YG-${cert.id}`}</span></p>
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="flex-1 bg-brand-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-brand-600 transition-colors text-sm shadow-theme-xs">
                                            Download
                                        </button>
                                        <button className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-medium p-2 rounded-lg transition-colors border border-gray-200 dark:border-gray-700 flex items-center justify-center" title="Share Certificate">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
