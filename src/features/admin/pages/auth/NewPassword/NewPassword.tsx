import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import Button from "../../../../../shared/components/common/FormButton/Button";
import { CiLocationArrow1 } from "react-icons/ci";
import { resetPassword } from "../../../../../apiServices/adminLogin";
import { toast } from "sonner";
const schema = z.object({
  newPassword: z.string(),
  code: z.string(),
});
export default function NewPassword() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ newPassword: string; code: string }>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: { newPassword: string; code: string }) => {
    await resetPassword(data).then((response) => {
      toast.success(response.message);
      navigate("/admin/Login");
    }).catch((error) => {
      toast.error(error.response.data.error);
    });
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-background via-background-alt to-background-elevated">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Illustration with floating animation */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-full max-w-lg animate-float">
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
                    تغيير كلمة المرور الخاصة بك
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
                      register={register("code")}
                      required
                      error={errors.code}
                      label="الرمز"
                      name="code"
                      type="text"
                      placeholder="أدخل الرمز الخاص بك"
                    />
                  </div>
                  <div className="group">
                    <FormInput
                      disabled={isSubmitting}
                      register={register("newPassword")}
                      required
                      error={errors.newPassword}
                      label="كلمة المرور الجديدة"
                      name="newPassword"
                      type="password"
                      placeholder="أدخل كلمة المرور الجديدة"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  isSubmitting={isSubmitting}
                  disabled={isSubmitting}
                  Icon={CiLocationArrow1}
                  type="submit"
                  submitText="جاري الإرسال..."
                  text="إرسال"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
