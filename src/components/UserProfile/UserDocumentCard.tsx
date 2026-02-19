import { UserProfileData } from "../../services/users.api";

interface UserDocumentCardProps {
    user?: UserProfileData;
}

export default function UserDocumentCard({ user }: UserDocumentCardProps) {
    const documents = [
        { label: "Aadhaar Front", url: user?.aadhaar_document_front_url },
        { label: "Aadhaar Back", url: user?.aadhaar_document_back_url },
        { label: "PAN Card", url: user?.pancard_document_url },
        { label: "High School Marksheet", url: user?.highschool_marksheet_url },
        { label: "Signature", url: user?.signature_image_url },
        { label: "ID Card (PDF)", url: user?.idcard_pdf },
        { label: "Admit Card (PDF)", url: user?.admit_card_pdf },
    ];

    return (
        <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <h4 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                Documents
            </h4>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {documents.map((doc, index) => (
                    doc.url ? (
                        <a
                            key={index}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-white/3"
                        >
                            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg dark:bg-blue-500/10">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <span className="text-sm font-medium text-gray-800 dark:text-white/90">{doc.label}</span>
                        </a>
                    ) : null
                ))}
            </div>
        </div>
    );
}
