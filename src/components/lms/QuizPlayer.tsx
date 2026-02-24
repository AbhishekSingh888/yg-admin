import { useState } from "react";
import Button from "../ui/button/Button";
import { StartQuizData, StartQuizQuestion } from "../../services/yogkulam.api";

interface QuizPlayerProps {
    quizData: StartQuizData;
    onCancel?: () => void;
    onComplete?: () => void;
}

export default function QuizPlayer({ quizData, onCancel, onComplete }: QuizPlayerProps) {
    const [isStarted, setIsStarted] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const { questions } = quizData;
    const currentQuestion = questions[currentQuestionIndex];

    const handleStart = () => {
        setIsStarted(true);
    };

    const handleOptionSelect = (optionKey: string) => {
        setSelectedAnswers((prev) => ({ ...prev, [currentQuestionIndex]: optionKey }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const handleSubmit = () => {
        // Implement actual submit logic using API here if needed in the future
        setIsSubmitted(true);
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    const handleComplete = () => {
        if (onComplete) onComplete();
    };

    const options = [
        { key: "option_a", label: currentQuestion?.option_a },
        { key: "option_b", label: currentQuestion?.option_b },
        { key: "option_c", label: currentQuestion?.option_c },
        { key: "option_d", label: currentQuestion?.option_d },
        { key: "option_e", label: currentQuestion?.option_e },
    ].filter((opt) => opt.label); // Filter out null/empty options

    return (
        <div className="mx-auto w-full max-w-4xl">
            {!isStarted ? (
                <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900/50 flex flex-col items-center justify-center">
                    <div className="mb-6 flex justify-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-brand-500/10">
                            <svg className="h-10 w-10 border-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="mb-4 text-3xl font-bold text-gray-800 dark:text-white/90">
                        {quizData.title}
                    </h1>
                    <p className="mb-8 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        {quizData.description}
                    </p>

                    <div className="mx-auto mb-8 grid w-full max-w-2xl grid-cols-2 gap-4 text-left sm:grid-cols-4">
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/30">
                            <div className="text-xs text-gray-500">Questions</div>
                            <div className="mt-1 font-semibold text-gray-800 dark:text-gray-200">{questions.length}</div>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/30">
                            <div className="text-xs text-gray-500">Time</div>
                            <div className="mt-1 font-semibold text-gray-800 dark:text-gray-200">{quizData.time_in_minutes} mins</div>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/30">
                            <div className="text-xs text-gray-500">Pass Mark</div>
                            <div className="mt-1 font-semibold text-gray-800 dark:text-gray-200">{quizData.pass_mark}/{quizData.max_mark}</div>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/30">
                            <div className="text-xs text-gray-500">Attempts</div>
                            <div className="mt-1 font-semibold text-gray-800 dark:text-gray-200">{quizData.no_of_attempt}</div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                        {onCancel && (
                            <Button variant="outline" onClick={handleCancel}>
                                Cancel
                            </Button>
                        )}
                        <Button onClick={handleStart} className="px-8 font-medium">
                            Start Quiz
                        </Button>
                    </div>
                </div>
            ) : isSubmitted ? (
                <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900/50 flex flex-col items-center justify-center min-h-[400px]">
                    <div className="mb-6 flex justify-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success-50 text-success-500 dark:bg-success-500/10">
                            <svg className="h-10 w-10 border-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    </div>
                    <h2 className="mb-4 text-2xl font-bold text-gray-800 dark:text-white/90">
                        Quiz Submitted Successfully!
                    </h2>
                    <p className="mb-8 text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                        Your answers have been recorded. You can view your results now.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {onCancel && (
                            <Button variant="outline" onClick={handleCancel}>
                                Back to Course
                            </Button>
                        )}
                        {onComplete && (
                            <Button onClick={handleComplete}>
                                View Results
                            </Button>
                        )}
                    </div>
                </div>
            ) : (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/50 md:p-8">
                    {/* Progress Bar and Timer Header */}
                    <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b border-gray-100 pb-6 dark:border-gray-800 md:flex-row">
                        <div className="w-full md:w-1/2">
                            <div className="mb-2 flex justify-between text-sm font-medium text-gray-600 dark:text-gray-400">
                                <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                                <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Completed</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                                <div
                                    className="h-full bg-brand-500 transition-all duration-300"
                                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-4 py-2 font-mono font-medium text-gray-800 dark:bg-gray-800/80 dark:text-gray-200 border border-gray-200 dark:border-gray-700 shadow-sm">
                            <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Time Left: {quizData.time_in_minutes}:00
                        </div>
                    </div>

                    {/* Question Content */}
                    <div className="mb-8 min-h-[250px]">
                        <h3 className="mb-6 text-xl font-medium leading-relaxed text-gray-800 dark:text-white/90">
                            <span className="mr-2 text-brand-500">{currentQuestionIndex + 1}.</span>
                            {currentQuestion.question}
                        </h3>

                        {/* Question Image if exists */}
                        {currentQuestion.question_image && (
                            <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-2 dark:border-gray-800 dark:bg-gray-800/30 max-w-md mx-auto">
                                <img src={currentQuestion.question_image} alt="Question Context" className="w-full h-auto rounded-lg object-contain" />
                            </div>
                        )}

                        <div className="grid gap-3 sm:grid-cols-1">
                            {options.map((option, idx) => {
                                const isSelected = selectedAnswers[currentQuestionIndex] === option.key;
                                const optionImage = currentQuestion[`${option.key}_image` as keyof StartQuizQuestion] as string | null;

                                return (
                                    <div
                                        key={option.key}
                                        onClick={() => handleOptionSelect(option.key)}
                                        className={`relative flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-200 ${isSelected
                                            ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500 dark:bg-brand-500/10"
                                            : "border-gray-200 hover:border-brand-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:border-gray-600 dark:hover:bg-gray-800/40"
                                            }`}
                                    >
                                        <div className="flex items-center gap-4 w-full">
                                            <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${isSelected
                                                ? "border-brand-500 bg-brand-500 text-white"
                                                : "border-gray-300 text-gray-500 dark:border-gray-600 dark:text-gray-400"
                                                }`}>
                                                {String.fromCharCode(65 + idx)}
                                            </div>
                                            <div className="flex-1 text-gray-700 dark:text-gray-200 font-medium">
                                                {option.label}
                                            </div>
                                        </div>
                                        {optionImage && (
                                            <div className="shrink-0 ml-4 max-w-[80px]">
                                                <img src={optionImage} alt={`Option ${String.fromCharCode(65 + idx)}`} className="w-full h-auto rounded border border-gray-200 dark:border-gray-700" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Footer Controls */}
                    <div className="flex items-center justify-between border-t border-gray-100 pt-6 dark:border-gray-800">
                        <Button
                            variant="outline"
                            onClick={handlePrev}
                            disabled={currentQuestionIndex === 0}
                        >
                            Previous
                        </Button>

                        {currentQuestionIndex === questions.length - 1 ? (
                            <Button onClick={handleSubmit} className="px-8 shadow-sm">
                                Submit Quiz
                            </Button>
                        ) : (
                            <Button onClick={handleNext} className="px-8 shadow-sm">
                                Next
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
