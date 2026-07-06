import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="flex h-full w-24 flex-col border-r-2 border-dark/10 bg-light backdrop-blur-sm transition-all duration-300 lg:w-80">
      <div className="border-b-2 border-gray-200 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center bg-dark justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary">
            <Users className="size-5" />
          </div>
          <div className="hidden lg:block">
            <p className="font-semibold text-dark">Contacts</p>
            <p className="text-xs text-gray-500">Stay connected</p>
          </div>
        </div>

        <label className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors">
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="size-3.5 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <span className="hidden lg:inline text-gray-700">Online only</span>
          </span>
          <span className="text-xs text-gray-500">{Math.max(onlineUsers.length - 1, 0)} online</span>
        </label>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {filteredUsers.map((user) => {
          const isActive = selectedUser?._id === user._id;
          const isOnline = onlineUsers.includes(user._id);

          return (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200 hover:border-primary/20 hover:bg-primary/10 ${
                isActive
                  ? "border-primary bg-primary shadow-sm" // Solid background, keeping the border width
                  : "border-transparent"
              }`}
            >
              <div className="relative mx-auto shrink-0 lg:mx-0">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.fullName}
                  className="size-12 rounded-full object-cover ring-2 ring-gray-200"
                />
                {isOnline && (
                  <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-emerald-500" />
                )}
              </div>

              <div className="hidden min-w-0 flex-1 text-left lg:block">
                {/* Notice the text colors now check isActive to turn white */}
                <div className={`truncate font-medium ${isActive ? "text-white" : "text-dark"}`}>
                  {user.fullName}
                </div>
                <div className={`text-sm ${isActive ? "text-white/80" : isOnline ? "text-emerald-500" : "text-gray-500"}`}>
                  {isOnline ? "Online" : "Offline"}
                </div>
              </div>
            </button>
          );
        })}

        {filteredUsers.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 px-4 py-6 text-center text-sm text-gray-500">
            No contacts match this view
          </div>
        )}
      </div>
    </aside>
  );
};
export default Sidebar;