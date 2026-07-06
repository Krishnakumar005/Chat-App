import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";

import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";

import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

import yellowBg from './assets/yellow.jpg';

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_45%)]">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-base-100/80 px-5 py-3 shadow-2xl backdrop-blur-xl">
          <Loader className="size-6 animate-spin text-primary" />
          <span className="text-sm font-medium text-base-content/80">Preparing your workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundImage: `url(${yellowBg})` }} className="bg-contain ">
      <Navbar />

      <main className="pt-16">
        <Routes>
          <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
          <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
          <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
          <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
        </Routes>
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          className: "rounded-2xl border border-base-300 bg-base-100/95 text-base-content shadow-xl",
        }}
      />
    </div>
  );
};
export default App;
