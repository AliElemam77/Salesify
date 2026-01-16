import { useState, useCallback, useEffect } from "react";
import api from "../../../lib/axiosInstance";
import { AxiosError } from "axios";
import { Document, Page } from "react-pdf";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaChevronLeft,
    FaChevronRight,
    FaExpand,
    FaFilePdf,
    FaTimes,
} from "react-icons/fa";

// Essential CSS for react-pdf to render correctly
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Initialize PDF.js worker
import "../utils/pdf-worker";

interface PDFSliderProps {
    pdfUrl: string;
    onOpenFullView: (pageNumber: number) => void;
    initialBlobUrl?: string | null;
}

export default function PDFSlider({ pdfUrl, onOpenFullView, initialBlobUrl }: PDFSliderProps) {
    const [numPages, setNumPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [isHovered, setIsHovered] = useState<boolean>(false);

    const [blobUrl, setBlobUrl] = useState<string | null>(null);
    const [fetchStatus, setFetchStatus] = useState<'idle' | 'fetching' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const fetchPDF = useCallback(async () => {
        try {
            setFetchStatus('fetching');
            setErrorMessage(null);
            setNumPages(0);
            setCurrentPage(1);

            // If we have a blob URL, just use it
            if (initialBlobUrl) {
                setBlobUrl(initialBlobUrl);
                setFetchStatus('idle');
                return;
            }

            if (initialBlobUrl === null) return;

            const response = await api.get(pdfUrl, {
                responseType: 'blob'
            });

            if (response.data.type !== 'application/pdf') {
                console.warn("Warning: Received blob is not application/pdf");
            }

            const url = URL.createObjectURL(response.data);
            setBlobUrl(url);
            setFetchStatus('idle');
        } catch (err: unknown) {
            console.error("PDF Fetch Error:", err);
            setFetchStatus('error');
            const error = err as AxiosError | Error;
            setErrorMessage(error.message || 'Error fetching PDF');
        }
    }, [pdfUrl, initialBlobUrl]);

    useEffect(() => {
        if (!pdfUrl) return;
        /*eslint-disable-next-line */
        fetchPDF();
    }, [fetchPDF, pdfUrl]);

    // Cleanup effect: Only revoke if it was fetched INTERNALLY
    useEffect(() => {
        return () => {
            if (blobUrl && blobUrl !== initialBlobUrl) {
                URL.revokeObjectURL(blobUrl);
            }
        };
    }, [blobUrl, initialBlobUrl]);

    const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
        setNumPages(numPages);
    }, []);

    const handlePrevPage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentPage((prev) => Math.max(1, prev - 1));
    };

    const handleNextPage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentPage((prev) => Math.min(numPages, prev + 1));
    };

    const handleOpenFullView = () => {
        onOpenFullView(currentPage);
    };

    return (
        <div className="relative" dir="rtl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-2xl">
                        <FaFilePdf className="text-primary text-2xl" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-text">معاينة البرنامج</h3>
                        <p className="text-text-muted text-sm">اضغط للعرض الكامل</p>
                    </div>
                </div>
                <div className="text-text-muted font-medium">
                    صفحة {currentPage} من {numPages}
                </div>
            </div>

            {/* PDF Slider Container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Main PDF Display */}
                <div
                    onClick={handleOpenFullView}
                    className="relative overflow-hidden rounded-3xl bg-linear-to-br from-surface-light to-surface shadow-2xl border border-white/10 cursor-pointer transition-all duration-500 hover:shadow-primary/20 hover:border-primary/30 min-h-125"
                >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* PDF Content */}
                    <div className="relative h-full flex items-center justify-center p-8 bg-linear-to-br from-slate-50 to-slate-100">
                        <Document
                            key={blobUrl}
                            file={blobUrl}
                            onLoadSuccess={onDocumentLoadSuccess}
                            onLoadError={(error: Error) => {
                                console.error("react-pdf Load Error:", error);
                                setFetchStatus('error');
                                setErrorMessage("فشل في معالجة الملف (تنسيق غير صالح)");
                            }}
                            loading={null}
                            error={null}
                            noData={null}
                        >
                            {numPages > 0 && (
                                <Page
                                    pageNumber={currentPage}
                                    width={800}
                                    renderTextLayer={false}
                                    renderAnnotationLayer={false}
                                    loading={null}
                                    className="shadow-2xl"
                                />
                            )}
                        </Document>

                        {(fetchStatus === 'fetching' || !blobUrl || numPages === 0 || fetchStatus === 'error') && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-20 p-6">
                                {(fetchStatus === 'error') ? (
                                    <div className="text-center">
                                        <div className="text-red-500 text-4xl mb-4 flex justify-center">
                                            <FaTimes />
                                        </div>
                                        <p className="text-red-600 font-bold mb-2">فشل التحميل</p>
                                        <p className="text-text-muted text-sm mb-4 line-clamp-2">{errorMessage}</p>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                fetchPDF();
                                            }}
                                            className="text-primary font-bold hover:underline"
                                        >
                                            إعادة المحاولة
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-6">
                                        <div className="relative">
                                            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent" />
                                            <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse" />
                                        </div>
                                        <p className="text-primary font-bold animate-pulse text-lg">
                                            {(!blobUrl || fetchStatus === 'fetching') ? "جاري تحميل الملف..." : "جاري معالجة الملف..."}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Expand Hint Overlay */}
                    <AnimatePresence>
                        {isHovered && fetchStatus === 'idle' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-black/5 flex items-center justify-center pointer-events-none"
                            >
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white font-bold flex items-center gap-2 shadow-2xl"
                                >
                                    <FaExpand className="text-xl animate-pulse" />
                                    <span>تكبير المعاينة</span>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation Controls */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
                    <motion.button
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNextPage}
                        disabled={currentPage >= numPages}
                        className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 shadow-2xl pointer-events-auto disabled:opacity-0 disabled:pointer-events-none transition-all duration-300"
                    >
                        <FaChevronLeft className="text-2xl" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1, x: -5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePrevPage}
                        disabled={currentPage <= 1}
                        className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 shadow-2xl pointer-events-auto disabled:opacity-0 disabled:pointer-events-none transition-all duration-300"
                    >
                        <FaChevronRight className="text-2xl" />
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
}
