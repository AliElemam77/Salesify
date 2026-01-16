import { useState } from "react";
import SectionHeader from "../../../../shared/components/common/SectionHeader/SectionHeader";
import { useCrud } from "../../../../shared/hooks/useCrudsQuery";
import { motion } from "framer-motion";
import { FaHistory, FaUser, FaCalendarAlt, FaFilePdf } from "react-icons/fa";
import Loader from "../../../../shared/components/common/Loader/Loader";
import SearchInput from "../../../../shared/components/common/SearchInput/SearchInput";
import { AnimatePresence } from "framer-motion";

interface PaginationInfo {
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
}

interface LogEntry {
  id: string;
  userId: string;
  packageId: string;
  pdfUrl: string | null;
  message: string;
  action?: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    role: string;
  };
}

interface LogsResponse {
  logs: LogEntry[];
  pagination: PaginationInfo;
}

export default function Notifications() {
  const [page, setPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading } = useCrud<LogsResponse>({
    queryKey: ["logs", page.toString()],
    endpoint: `users/logs?page=${page}&limit=20`,
    enabled: true,
  });
  const logs = data?.logs || [];
  const pagination = data?.pagination;

  const filteredLogs = logs.filter(
    (log: LogEntry) =>
      log.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <Loader />;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-8 p-2"
      >
        <SectionHeader
          title="سجلات النظام"
          description="تتبع جميع الأنشطة والعمليات التي تمت في النظام"
        />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن مستخدم، حدث، أو رسالة..."
        />

        <div className="overflow-hidden rounded-2xl border border-border-light shadow-xl bg-surface backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse overflow-hidden">
              <thead>
                <tr className="bg-surface-elevated/50 border-b border-border-light">
                  <th className="p-5 text-right text-sm font-bold text-text-muted uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-primary/60" />
                      <span>المستخدم</span>
                    </div>
                  </th>
                  <th className="p-5 text-right text-sm font-bold text-text-muted uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-primary/60" />
                      <span>التاريخ والوقت</span>
                    </div>
                  </th>
                  <th className="p-5  text-right text-sm font-bold text-text-muted uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <FaHistory className="text-primary/60" />
                      <span>الحدث / الرسالة</span>
                    </div>
                  </th>
                  <th className="p-5 text-right text-sm font-bold text-text-muted uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <FaFilePdf className="text-primary/60" />
                      <span>عرض ال PDF</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light/50">
                <AnimatePresence mode="popLayout">
                  {filteredLogs && filteredLogs.length > 0 ? (
                    filteredLogs.map((item: LogEntry, index: number) => (
                      <motion.tr
                        layout
                        key={item.id || index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: index * 0.05 }}
                        className="hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-bold text-xs">
                              {item.user?.name?.charAt(0) || "U"}
                            </div>
                            <span className="text-sm text-text font-bold">
                              {item.user?.name || "مستخدم غير معروف"}
                            </span>
                          </div>
                        </td>
                        <td className="p-5 text-sm text-text-muted">
                          {new Date(item.createdAt).toLocaleString("ar-EG", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="p-5">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-text leading-relaxed font-medium">
                              {item.message}
                            </span>
                            {item.action && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/10 text-secondary w-fit font-bold uppercase">
                                {item.action}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-5">
                          {item.pdfUrl ? (
                            <a
                              target="_blank"
                              href={item.pdfUrl}
                              className="underline cursor-pointer flex items-center gap-2 text-primary font-bold hover:text-primary-hover transition-colors"
                            >
                              <FaFilePdf className="w-4 h-4" />
                              <span>عرض الملف</span>
                            </a>
                          ) : (
                            <span className="text-text-muted text-xs italic">
                              لا يوجد ملف
                            </span>
                          )}
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <td colSpan={4} className="p-20 text-center">
                        <div className="flex flex-col items-center gap-4">
                          <div className="w-16 h-16 bg-surface-hover rounded-full flex items-center justify-center text-text-muted">
                            <FaHistory size={32} />
                          </div>
                          <p className="text-text-muted font-medium">
                            {searchTerm
                              ? `لا توجد نتائج للبحث عن "${searchTerm}"`
                              : "لا توجد سجلات متاحة حالياً"}
                          </p>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-border-light bg-surface-elevated/30 rounded-b-2xl">
            <div className="text-sm text-text-muted font-medium">
              صفحة <span className="text-primary">{pagination.page}</span> من{" "}
              <span className="text-primary">{pagination.totalPages}</span>
            </div>
            <div className="flex gap-3">
              <button
                disabled={pagination.page === "1"}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-6 py-2 rounded-xl border border-border-light hover:border-primary/50 hover:bg-primary/5 text-text-main text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
              >
                السابق
              </button>
              <button
                disabled={!pagination.hasNext}
                onClick={() => setPage((prev) => prev + 1)}
                className="px-6 py-2 rounded-xl border border-border-light hover:border-primary/50 hover:bg-primary/5 text-text-main text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
