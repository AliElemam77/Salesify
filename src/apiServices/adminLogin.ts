import api from "../lib/axiosInstance";

// super admin login
export async function superAdminLogin(data: {
  email: string;
  password: string;
}) {
  const response = await api.post("/auth/super-admin/login", data);
  const { otpToken } = response.data.data;
  localStorage.setItem("otpToken", otpToken);
  return response.data;
}

// admin login
export async function adminLogin(data: { email: string }) {
  const response = await api.post("/auth/login", data);
  const { otpToken } = response.data.data;
  localStorage.setItem("otpToken", otpToken);
  return response.data;
}

// otp
export async function sendOtp(data: { code: string }) {
  const response = await api.post("/auth/verify-otp", {
    otpToken: localStorage.getItem("otpToken"),
    code: data.code,
  });
  localStorage.setItem("token", response.data.data.token);
  localStorage.setItem("user", JSON.stringify(response.data.data.user));
  localStorage.removeItem("otpToken");
  return response.data;
}

// super admin forgot password
export async function forgotPassword(data: { email: string }) {
  const response = await api.post("/auth/super-admin/forgot-password", data);
  localStorage.setItem("resetToken", response.data.data.resetToken);
  return response.data;
}

// super admin reset password
export async function resetPassword(data: {
  newPassword: string;
  code: string;
}) {
  const response = await api.post("/auth/super-admin/reset-password", {
    newPassword: data.newPassword,
    code: data.code,
    resetToken: localStorage.getItem("resetToken"),
  });
  return response.data;
}

// logout
export async function Logout() {
  // const response = await api.post("/auth/logout");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("user-package");
  window.location.href = "/admin/Login";
  // return response.data;
}
