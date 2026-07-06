import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import Logo from "../assets/logo_icon.svg";
import { Link } from "react-router-dom";

import toast from "react-hot-toast";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = validateForm();

    if (success === true) signup(formData);
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] bg-transparent  backdrop-blur-sm">
      <div className="flex items-center justify-center px-6 py-12 sm:px-12 ">
        <div className="w-full bg-light max-w-md rounded-[2rem] border border-white/10 bg-base-100/80 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.25)] backdrop-blur-xl">
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex size-14 items-center justify-center rounded-2xl">
                <img src={Logo} className="h-10 w-10" alt="PulseChat" />
              </div>
            </div>
            <h1 className="text-3xl text-dark font-bold">Create your account</h1>
            <p className="mt-2 text-dark">Start chatting with a polished, modern experience</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-control">
              <label className="label px-0 pb-2">
                <span className="label-text font-medium">Full Name</span>
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <User className="size-5 text-base-content/40" />
                </div>
                <input
                  type="text"
                  className="input bg-light text-dark text-bold border-2 border-dark input-bordered w-full rounded-2xl pl-10 focus:border-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-gray-500"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label px-0 pb-2">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="size-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className="input bg-light text-dark text-bold border-2 border-dark input-bordered w-full rounded-2xl pl-10 focus:border-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-gray-500"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label px-0 pb-2">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="size-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input text-dark text-bold bg-light border-2 border-dark input-bordered w-full rounded-2xl pl-10 focus:border-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-gray-500"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-3" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="size-5 text-base-content/40" /> : <Eye className="size-5 text-base-content/40" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn bg-primary text-white outline-none border border-primary hover:border-primary hover:bg-[#E94F37]/80 w-full rounded-2xl" disabled={isSigningUp}>
              {isSigningUp ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base-content/60">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary transition hover:opacity-80">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
export default SignUpPage;
