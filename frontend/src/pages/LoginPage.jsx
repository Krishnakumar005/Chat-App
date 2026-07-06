import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import Logo from "../assets/logo_icon.svg";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] backdrop-blur-sm">
      <div className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md rounded-[2rem] border border-white bg-light p-8 shadow-[0_30px_80px_rgba(15,23,42,0.25)] backdrop-blur-xl">
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex size-14 items-center justify-center rounded-2xl ">
                <img src={Logo} className="h-10 w-10" alt="PulseChat" />
              </div>
            </div>
            <h1 className="text-3xl text-[#393E41] font-bold">Welcome back</h1>
            <p className="mt-2 text-[#393E41]">Sign in to continue your conversations</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-control">
              <label className="label px-0 pb-2">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className="input text-dark text-bold bg-light border-2 border-dark input-bordered w-full rounded-2xl pl-10 focus:border-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-gray-500"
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
                  <Lock className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input bg-light text-dark text-bold border-2 border-dark input-bordered w-full rounded-2xl pl-10 focus:border-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-gray-500"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-3" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-5 w-5 text-base-content/40" /> : <Eye className="h-5 w-5 text-base-content/40" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn bg-primary text-white outline-none border border-primary hover:border-primary hover:bg-[#E94F37]/80 w-full rounded-2xl" disabled={isLoggingIn}>
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base-content/60">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="font-semibold text-primary transition hover:opacity-80">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
export default LoginPage;
