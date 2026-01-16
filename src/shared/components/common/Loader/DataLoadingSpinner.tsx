import { FaSpinner } from "react-icons/fa";

interface DataLoadingSpinnerProps {
    text?: string;
}

export default function DataLoadingSpinner({ text = "جاري التحميل..." }: DataLoadingSpinnerProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <div className="relative">
                <FaSpinner className="text-6xl text-primary animate-spin" />
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
            </div>
            <p className="text-text-secondary font-bold text-xl animate-pulse">
                {text}
            </p>
        </div>
    );
}
