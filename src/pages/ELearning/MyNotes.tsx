import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { apiService } from "../../services/yogkulam.api";

interface NoteItem {
    id: number;
    title: string;
    content: string;
    course_name?: string;
    created_at: string;
}

export default function MyNotes() {
    const [notes, setNotes] = useState<NoteItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await apiService.getNotes();
                if (res.success) {
                    setNotes(res.data);
                } else {
                    setError(res.message || "Failed to fetch notes");
                }
            } catch (err) {
                setError("An error occurred while fetching notes");
            } finally {
                setIsLoading(false);
            }
        };
        fetchNotes();
    }, []);

    return (
        <>
            <PageMeta title="My Notes" description="Your personal learning notes" />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6 min-h-[calc(100vh-140px)] flex flex-col">
                <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">My Notes</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Important notes and bookmarks you've saved while learning.
                        </p>
                    </div>
                    <div>
                        <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors shadow-theme-xs">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                            New Note
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-gray-500">Loading your notes...</div>
                    </div>
                ) : error ? (
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-error-500 text-center">{error}</div>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="flex-grow flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800/30">
                        <div className="text-center px-6 py-12">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-800 dark:text-white/90 mb-1">No notes yet</h3>
                            <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">You haven't created any notes yet. Create a note while watching a video to remember key points.</p>
                            <button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 shadow-sm transition-colors">
                                Add your first note
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {notes.map((note) => (
                            <div key={note.id} className="group relative flex flex-col bg-amber-50 dark:bg-[#2b2a26] border border-amber-100 dark:border-[#3d3a33] rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer">
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors p-1 bg-white/50 dark:bg-black/20 rounded-md backdrop-blur-sm">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                                    </button>
                                </div>
                                <h4 className="font-medium text-gray-800 dark:text-white/95 text-base mb-2 pr-6">
                                    {note.title}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-4 leading-relaxed flex-grow">
                                    {note.content}
                                </p>
                                <div className="mt-4 pt-4 border-t border-amber-200/50 dark:border-[#3d3a33]/50 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                                    <span className="truncate max-w-[60%]">{note.course_name || 'General'}</span>
                                    <span>{new Date(note.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
