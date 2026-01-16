import { useState } from "react";
import { MdCheckCircleOutline, MdVisibility } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { usePackageDaysStore } from "../../store/usePackageDaysStore";
import useUserRole from "../../../../shared/hooks/useUserRole";
import PDFViewerModal from "../../../user/components/PDFViewerModal";

export default function PackageSuccess() {
  const navigate = useNavigate();
  const { packageId } = usePackageDaysStore();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { isSuperAdmin } = useUserRole();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-in fade-in zoom-in duration-500 space-y-8">
      <div className="flex flex-col items-center">
        <div className="bg-green-50 p-6 rounded-full mb-6">
          <MdCheckCircleOutline className="text-green-500 w-20 h-20" />
        </div>

        <h2 className="text-3xl font-bold text-text mb-4">
          تم إنشاء الباقة بنجاح!
        </h2>

        <p className="text-text-muted max-w-md mb-6 text-lg">
          تم حفظ الباقة وهي الآن جاهزة. يمكنك معاينة الملف النهائي أدناه أو
          العودة لقائمة الباقات.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mb-10">
          {!isSuperAdmin ? (
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="flex-1 bg-secondary hover:bg-secondary-hover cursor-pointer text-white px-6 py-3 rounded-xl font-medium transition shadow-md flex items-center justify-center gap-2"
            >
              <MdVisibility size={20} />
              معاينة الملف
            </button>
          ) : (
            <Link
              to={`/all-packages/${packageId}`}
              className="flex-1 bg-secondary hover:bg-secondary-hover cursor-pointer text-white px-6 py-3 rounded-xl font-medium transition shadow-md flex items-center justify-center gap-2"
            >
              <MdVisibility size={20} />
              معاينة الملف
            </Link>
          )}
          <button
            onClick={() => navigate("/all-packages")}
            className="flex-1 bg-primary hover:bg-primary/80 cursor-pointer text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
          >
            عرض جميع الباقات
          </button>
        </div>
      </div>

      <PDFViewerModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        pdfUrl={`/packages/${packageId}/preview`}
      />
    </div>
  );
}
