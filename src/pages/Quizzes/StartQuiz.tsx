import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { apiService, StartQuizData } from "../../services/yogkulam.api";
import Button from "../../components/ui/button/Button";
import QuizPlayer from "../../components/lms/QuizPlayer";
export default function StartQuiz() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();

    const [quizData, setQuizData] = useState<StartQuizData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        const fetchQuizData = async () => {
            if (!slug) return;
            try {
                const res = await apiService.startQuiz(slug);
                if (res.success) {
                    setQuizData(res.data);
                } else {
                    setError(res.message || "Failed to load quiz.");
                }
            } catch (err) {
                setError("An error occurred while loading the quiz.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchQuizData();
    }, [slug]);

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="text-gray-500">Loading quiz details...</div>
            </div>
        );
    }

    if (error || !quizData) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center text-error-500">
                <div className="mb-4 text-xl">{error || "Quiz not found."}</div>
                <Button onClick={() => navigate("/quiz")} size="sm" variant="outline">
                    Back to Quizzes
                </Button>
            </div>
        );
    }

    return (
        <>
            <PageMeta title={`Quiz: ${quizData.title}`} description={quizData.description} />
            <div className="mx-auto max-w-4xl p-4 md:p-6">
                <QuizPlayer
                    quizData={quizData}
                    onCancel={() => navigate("/quiz")}
                    onComplete={() => navigate("/quiz-results")}
                />
            </div>
        </>
    );
}
