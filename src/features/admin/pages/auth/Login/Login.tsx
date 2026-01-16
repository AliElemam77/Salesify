import { useForm } from "react-hook-form";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import Button from "../../../../../shared/components/common/FormButton/Button";
import { CiLocationArrow1 } from "react-icons/ci";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { superAdminLogin } from "../../../../../apiServices/adminLogin";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
interface FormValues {
  email: string;
  password: string;
}
const schema = z.object({
  email: z.email({ message: "يرجى إدخال بريد إلكتروني صالح" }),
  password: z
    .string()
    .min(6, { message: "يجب أن تكون كلمة المرور 6 أحرف على الأقل" }),
});
export default function AdminLogin() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });
  const onSubmit = async (data: FormValues) => {
    await superAdminLogin(data).then((response) => {
      toast.success(response.message);
      navigate("/Otp", { replace: true });
    }).catch((error) => {
      toast.error(error.response.data.error);
    });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 bg-linear-to-br from-background via-background-alt to-background-elevated">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Illustration with floating animation */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-full max-w-lg animate-float">
            <div className="absolute inset-0 bg-linear-to-r from-primary/30 to-secondary/30 rounded-full blur-3xl"></div>
            <img
              src="/images/admin-login.svg"
              alt="Admin Login Illustration"
              className="relative z-10 w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="relative">
          {/* Glass Card with enhanced effects */}
          <div className="relative glass-effect rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 backdrop-blur-xl">
            {/* Glow effect on hover */}
            <div className="absolute -inset-0.5 bg-linear-to-r from-primary via-secondary to-accent rounded-3xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500"></div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col items-center gap-6 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/30 rounded-2xl blur-xl"></div>
                  <img
                    src="/logos/fav-logo.svg"
                    alt="Logo"
                    className="relative w-16 h-16 drop-shadow-lg"
                  />
                </div>

                <div className="text-center">
                  <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent mb-2">
                    مرحباً بك
                  </h1>
                  <p className="text-text-muted text-sm md:text-base">
                    تسجيل الدخول للمسؤول الرئيسي
                  </p>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-5">
                  {/* Username Input */}
                  <div className="group">
                    <FormInput
                      disabled={isSubmitting}
                      register={register("email")}
                      required
                      error={errors.email}
                      label="البريد الإلكتروني"
                      name="email"
                      type="email"
                      placeholder="أدخل بريدك الإلكتروني"
                    />
                  </div>

                  {/* Password Input */}
                  <div className="group">
                    <FormInput
                      disabled={isSubmitting}
                      register={register("password")}
                      required
                      error={errors.password}
                      label="كلمة المرور"
                      name="password"
                      type="password"
                      placeholder="أدخل كلمة المرور"
                    />
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                  <Link
                    to="/forget-password"
                    className="text-primary hover:text-primary-light transition-colors font-medium"
                  >
                    نسيت كلمة المرور؟
                  </Link>
                  <Link
                    to="/users-login"
                    className="text-primary hover:text-primary-light transition-colors font-medium"
                  >
                    هل أنت مسؤول أو مبيعات؟
                  </Link>
                </div>

                {/* Submit Button */}
                <Button
                  isSubmitting={isSubmitting}
                  Icon={CiLocationArrow1}
                  text="تسجيل الدخول"
                  submitText="جاري تسجيل الدخول..."
                />

                {/* Divider */}
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-surface text-text-muted">
                      وصول آمن للمسؤول
                    </span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
