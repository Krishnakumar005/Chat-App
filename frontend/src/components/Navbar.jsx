import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, User } from "lucide-react";
import Logo from "../assets/logo_icon.svg";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#F6F7EB]/10 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 transition-all hover:opacity-90">
          <div className="flex size-11 items-center justify-center rounded-2xl text-[#393E41]">
            <img src={Logo} className="h-8 w-8" alt="PulseChat logo" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-light">Chat App</h1>
            <p className="text-xs text-light/70">Modern conversations</p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {authUser && (
            <>
              <Link to="/profile" className="btn btn-ghost btn-sm rounded-full gap-2">
                <User className="size-4" />
                <span className="hidden sm:inline text-light">Profile</span>
              </Link>

              <button className="btn btn-ghost btn-sm rounded-full gap-2 text-light hover:bg-white/10" onClick={logout}>
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
