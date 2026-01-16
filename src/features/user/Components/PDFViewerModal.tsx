import { useEffect, useState, useRef, useCallback } from "react";
import api from "../../../lib/axiosInstance";
import { AxiosError } from "axios";
import { createPortal } from "react-dom";
import { Document, Page } from "react-pdf";
import { motion, AnimatePresence } from "framer-motion";
import { useUserPackageStore } from "../store/useUserPackage";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaSearchPlus,
  FaSearchMinus,
  FaExpand,
  FaDownload,
  FaRocket,
} from "react-icons/fa";
import Button from "../../../shared/components/common/FormButton/Button";

// Essential CSS for react-pdf to render correctly
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Initialize PDF.js worker
import "../utils/pdf-worker";

interface PDFViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  initialPage?: number;
  initialBlobUrl?: string | null;
}

export default function PDFViewerModal({
  isOpen,
  onClose,
  pdfUrl,
  initialPage = 1,
  initialBlobUrl,
}: PDFViewerModalProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(initialPage);
  const [scale, setScale] = useState<number>(1.0);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(true);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [fetchStatus, setFetchStatus] = useState<
    "idle" | "fetching" | "loading" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Get package and client names from store for filename
  const packageName = useUserPackageStore((state) => state.packageName);
  const clientName = useUserPackageStore((state) => state.clientName);

  const fetchPDF = useCallback(async () => {
    if (initialBlobUrl === null) return;

    try {
      setFetchStatus("fetching");
      setErrorMessage(null);
      setNumPages(0);
      setPageNumber(initialPage || 1);

      // If we have a blob URL, just use it
      if (initialBlobUrl) {
        setPdfBlobUrl(initialBlobUrl);
        setFetchStatus("loading");
        return;
      }

      const response = await api.get(pdfUrl, {
        responseType: "blob",
      });

      const url = URL.createObjectURL(response.data);
      setPdfBlobUrl(url);
      setFetchStatus("loading");
    } catch (err: unknown) {
      console.error("PDF Fetch Error:", err);
      setFetchStatus("error");
      const error = err as AxiosError | Error;
      setErrorMessage(error.message || "فشل في الاتصال بالخادم");
    }
  }, [pdfUrl, initialPage, initialBlobUrl]);

  useEffect(() => {
    if (isOpen) {
      fetchPDF();
    }
  }, [isOpen, fetchPDF]);

  // Cleanup effect: Only revoke if it was fetched INTERNALLY (not passed as initialBlobUrl)
  useEffect(() => {
    return () => {
      if (pdfBlobUrl && pdfBlobUrl !== initialBlobUrl) {
        URL.revokeObjectURL(pdfBlobUrl);
      }
    };
  }, [pdfBlobUrl, initialBlobUrl]);

  useEffect(() => {
    setPageNumber(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // Reset state when closing to avoid stale data on next open
      // but keep it if we want it to persist. 
      // Given the error, resetting might be safer.
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const onDocumentLoadSuccess = useCallback(
    ({ numPages }: { numPages: number }) => {
      setNumPages(numPages);
      setFetchStatus("idle");
    },
    []
  );

  const handlePrevPage = () => {
    setPageNumber((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setPageNumber((prev) => Math.min(numPages, prev + 1));
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(3.0, prev + 0.25));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(0.5, prev - 0.25));
  };

  const handleFitToScreen = () => {
    setScale(1.0);
  };

  const handleDownload = async () => {
    try {
      if (!pdfBlobUrl) return;

      // Create filename from package name + client name
      const sanitizedPackageName = packageName?.replace(/[^a-zA-Z0-9\u0600-\u06FF\s]/g, "").trim() || "Package";
      const sanitizedClientName = clientName?.replace(/[^a-zA-Z0-9\u0600-\u06FF\s]/g, "").trim() || "Client";
      const filename = `${sanitizedPackageName} - ${sanitizedClientName}.pdf`;

      const link = document.createElement("a");
      link.href = pdfBlobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
      const { toast } = await import("sonner");
      toast.error("فشل تحميل الملف");
    }
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        setPageNumber((prev) => Math.min(numPages, prev + 1)); // RTL
      if (e.key === "ArrowRight")
        setPageNumber((prev) => Math.max(1, prev - 1)); // RTL
      if (e.key === "+" || e.key === "=")
        setScale((prev) => Math.min(3.0, prev + 0.25));
      if (e.key === "-") setScale((prev) => Math.max(0.5, prev - 0.25));
    },
    [isOpen, numPages, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/80"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[95vw] h-[95vh] bg-surface/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-surface/50">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-text" dir="rtl">
                  معاينة البرنامج
                </h2>
                <div className="text-sm text-text-muted font-medium" dir="rtl">
                  صفحة {pageNumber} من {numPages}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  title="تحميل PDF"
                >
                  <FaDownload />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowThumbnails(!showThumbnails)}
                  className="p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  title="عرض/إخفاء الصفحات المصغرة"
                >
                  <FaExpand />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleZoomOut}
                  className="p-3 rounded-xl bg-surface-light text-text hover:bg-surface-lighter transition-colors"
                  title="تصغير"
                >
                  <FaSearchMinus />
                </motion.button>
                <div className="px-4 py-2 bg-surface-light rounded-xl text-text font-semibold min-w-20 text-center">
                  {Math.round(scale * 100)}%
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleZoomIn}
                  className="p-3 rounded-xl bg-surface-light text-text hover:bg-surface-lighter transition-colors"
                  title="تكبير"
                >
                  <FaSearchPlus />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleFitToScreen}
                  className="px-4 py-2 rounded-xl bg-surface-light text-text hover:bg-surface-lighter transition-colors text-sm font-medium"
                  title="ملائمة للشاشة"
                >
                  ملائمة
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                  title="إغلاق"
                >
                  <FaTimes />
                </motion.button>
              </div>
            </div>

            <div className="flex-1 flex overflow-hidden relative">
              <div className="flex flex-1 overflow-hidden" dir="rtl">
                <Document
                  key={pdfBlobUrl}
                  file={pdfBlobUrl}
                  onLoadSuccess={onDocumentLoadSuccess}
                  onLoadError={(err) => {
                    console.error("PDF Load Error:", err);
                    setFetchStatus("error");
                    setErrorMessage("فشل في معالجة ملف الـ PDF");
                  }}
                  loading={null}
                  error={null}
                  noData={null}
                  className="flex flex-1 h-full overflow-hidden"
                >
                  {/* Thumbnails Sidebar */}
                  <AnimatePresence mode="wait">
                    {showThumbnails && (
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "200px", opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-l border-white/10 bg-surface/30 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent w-50 h-full"
                        dir="rtl"
                      >
                        <div className="p-3">
                          <div className="space-y-3">
                            {Array.from(
                              { length: numPages },
                              (_, i) => i + 1
                            ).map((page) => (
                              <motion.button
                                key={page}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setPageNumber(page)}
                                className={`w-full rounded-xl overflow-hidden border-2 transition-all block ${page === pageNumber
                                  ? "border-primary shadow-lg shadow-primary/30"
                                  : "border-white/10 hover:border-white/30"
                                  }`}
                              >
                                <div className="relative bg-white">
                                  <Page
                                    pageNumber={page}
                                    width={150}
                                    renderTextLayer={false}
                                    renderAnnotationLayer={false}
                                    loading={null}
                                  />
                                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-2">
                                    <p className="text-white text-xs font-bold text-center">
                                      {page}
                                    </p>
                                  </div>
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Main PDF Viewer */}
                  <div
                    ref={scrollContainerRef}
                    className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent relative"
                  >
                    <div className="flex items-start justify-center min-h-full p-6">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-white shadow-2xl rounded-lg overflow-hidden"
                      >
                        {numPages > 0 && (
                          <Page
                            pageNumber={pageNumber}
                            scale={scale}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                            loading={null}
                          />
                        )}
                      </motion.div>
                    </div>
                  </div>
                </Document>

                {/* Status Overlays */}
                {(fetchStatus === "fetching" || fetchStatus === "loading" || (pdfBlobUrl && numPages === 0)) && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface/50 backdrop-blur-sm z-10 gap-6">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-20 w-20 border-4 border-primary border-t-transparent" />
                      <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse" />
                    </div>
                    <div className="text-center space-y-2">
                      <p className="text-2xl font-bold text-text animate-pulse">
                        {fetchStatus === "fetching" ? "جاري جلب الملف من الخادم..." : "جاري معالجة الملف..."}
                      </p>
                      <p className="text-text-muted">
                        {fetchStatus === "fetching" ? "نطلب الملف الآن، انتظر لحظة" : "نقوم بتحضير الصفحات للمعاينة"}
                      </p>
                    </div>
                  </div>
                )}

                {fetchStatus === "error" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface/50 backdrop-blur-sm z-10 gap-6 p-8">
                    <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 text-4xl shadow-lg shadow-red-500/20">
                      <FaTimes />
                    </div>
                    <div className="text-center space-y-2">
                      <p className="text-2xl font-bold text-red-500">
                        فشل في جلب المعاينة
                      </p>
                      <p className="text-text-muted font-medium">
                        {errorMessage}
                      </p>
                    </div>
                    <div className="w-50">
                      <Button
                        onClick={fetchPDF}
                        isSubmitting={false}
                        Icon={FaRocket}
                        text="إعادة المحاولة"
                        submitText="جاري التحميل..."
                        className="border-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="px-6 py-4 border-t border-white/10 bg-surface/50">
              <div className="flex items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextPage}
                  disabled={pageNumber >= numPages}
                  className="p-4 rounded-xl bg-primary text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2 font-bold"
                  dir="rtl"
                >
                  <FaChevronRight />
                  التالي
                </motion.button>
                <div className="px-6 py-3 bg-surface-light rounded-xl">
                  <input
                    type="number"
                    min={1}
                    max={numPages}
                    value={pageNumber}
                    onChange={(e) => {
                      const page = parseInt(e.target.value);
                      if (page >= 1 && page <= numPages) {
                        setPageNumber(page);
                      }
                    }}
                    className="w-16 text-center bg-transparent text-text font-bold outline-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePrevPage}
                  disabled={pageNumber <= 1}
                  className="p-4 rounded-xl bg-primary text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2 font-bold"
                  dir="rtl"
                >
                  السابق
                  <FaChevronLeft />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
