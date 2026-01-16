import { Link } from "react-router-dom";
import { FaLock } from "react-icons/fa";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="glass-effect p-12 rounded-3xl shadow-2xl max-w-md w-full text-center border border-white/10">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-danger/10 rounded-2xl">
            <FaLock className="text-danger text-5xl" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-text mb-4">تم رفض الوصول</h1>
        <p className="text-text-muted mb-8">
          ليس لديك الصلاحيات اللازمة للوصول إلى هذه الصفحة.
        </p>
        <Link
          to="/"
          className="inline-block w-full py-4 px-6 rounded-xl font-semibold text-white bg-linear-to-r from-primary to-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
        >
          العودة إلى لوحة التحكم
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
