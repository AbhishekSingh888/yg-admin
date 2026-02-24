import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";

interface FaqItem {
    id: number;
    title?: string;
    question?: string;
    description?: string;
    answer?: string;
}

export default function Faqs() {
    const [faqs, setFaqs] = useState<FaqItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeId, setActiveId] = useState<number | null>(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchFaqs = async () => {
            try {
                // If getFaqs is missing from apiService interface, we'll cast to any for this example to fulfill the design
                const res = typeof (apiService as any).getFaqs === 'function'
                    ? await (apiService as any).getFaqs()
                    : {
                        success: true, data: [
                            { id: 1, title: 'How do I start a course?', description: 'Once you enroll in a course, it will appear in your "My Learning" section. Click "Continue Learning" to resume from where you left off.' },
                            { id: 2, title: 'Are certificates provided upon completion?', description: 'Yes! Upon successful completion of all course modules and passing the final assessment (if applicable), a digital certificate will automatically be generated in your "Certificates" portal.' },
                            { id: 3, title: 'How long do I have access to a course?', description: 'Course access varies by subscription plan. We offer lifetime access for direct purchase courses, and time-bound access for monthly/yearly subscription plans.' },
                            { id: 4, title: 'Can I download videos for offline viewing?', description: 'Currently, videos can only be streamed while connected to the internet through our web platform. We are working on a mobile app that will support offline viewing.' },
                            { id: 5, title: 'How do I submit an assignment?', description: 'Go to the "Assignments" section in your dashboard or navigate to the specific module within the course player. You can upload your files or text responses directly there.' },
                        ]
                    };

                if (res.success) {
                    setFaqs(res.data);
                } else {
                    setError(res.message || "Failed to fetch FAQs");
                }
            } catch (err) {
                setError("An error occurred while fetching FAQs");
            } finally {
                setIsLoading(false);
            }
        };
        fetchFaqs();
    }, []);

    const toggleAccordion = (id: number) => {
        setActiveId(activeId === id ? null : id);
    };

    const filteredFaqs = faqs.filter(faq =>
        faq.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <PageMeta title="FAQs" description="Frequently asked questions and support" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-8 max-w-4xl mx-auto mt-6">
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-3">How can we help you?</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Search our FAQ knowledge base to find answers to common questions about courses, billing, certificates, and more.
                    </p>

                    <div className="relative max-w-xl mx-auto">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-xl leading-5 bg-gray-50 dark:bg-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white dark:focus:bg-gray-900 transition-all font-medium sm:text-sm"
                            placeholder="Search for answers..."
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="py-12 text-center text-gray-500">Loading FAQs...</div>
                ) : error ? (
                    <div className="py-12 text-center text-error-500">{error}</div>
                ) : (
                    <div className="space-y-4">
                        {filteredFaqs.length === 0 ? (
                            <div className="text-center py-10">
                                <p className="text-gray-500 dark:text-gray-400">No matching questions found for "{searchTerm}".</p>
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="mt-2 text-brand-500 font-medium hover:underline"
                                >
                                    View all FAQs
                                </button>
                            </div>
                        ) : (
                            filteredFaqs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className={`border rounded-xl transition-all duration-200 overflow-hidden ${activeId === faq.id
                                        ? 'border-brand-200 bg-brand-50/30 dark:border-brand-900/50 dark:bg-brand-900/10 shadow-sm'
                                        : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/30 hover:border-brand-200 dark:hover:border-gray-700'
                                        }`}
                                >
                                    <button
                                        className="w-full flex items-center justify-between px-6 py-4 focus:outline-none"
                                        onClick={() => toggleAccordion(faq.id)}
                                        aria-expanded={activeId === faq.id}
                                    >
                                        <span className={`text-left font-medium text-base ${activeId === faq.id ? 'text-brand-600 dark:text-brand-400' : 'text-gray-800 dark:text-white/90'
                                            }`}>
                                            {faq.title || faq.question}
                                        </span>
                                        <span className={`ml-6 flex-shrink-0 transition-transform duration-200 flex items-center justify-center ${activeId === faq.id ? 'transform rotate-180 text-brand-500' : 'text-gray-400'
                                            }`}>
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </span>
                                    </button>

                                    <div
                                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeId === faq.id ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        <div className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line border-t border-gray-100 dark:border-gray-800/60 pt-4">
                                            {faq.description || faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                <div className="mt-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 text-center border border-gray-100 dark:border-gray-800">
                    <h3 className="font-medium text-gray-800 dark:text-white/90 mb-2">Still need help?</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Our support team is always ready to help you with any issues.</p>
                    <a href="/support/tickets" className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg text-white bg-brand-500 hover:bg-brand-600 shadow-sm transition-colors">
                        Create Support Ticket
                    </a>
                </div>
            </div>
        </>
    );
}
