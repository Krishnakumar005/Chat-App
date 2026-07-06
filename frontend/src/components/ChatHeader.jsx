import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  return (
    <div className="border-b-2 border-gray-200 bg-light px-4 py-4 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
              className="size-10 rounded-full object-cover ring-2 ring-base-300/70"
            />
            {onlineUsers.includes(selectedUser._id) && (
              <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-base-100 bg-emerald-500" />
            )}
          </div>

          <div>
            <h3 className="font-semibold text-dark">{selectedUser.fullName}</h3>
            <p className={`text-sm ${onlineUsers.includes(selectedUser._id) ? "text-emerald-500" : "text-red-500"}`}>
              {onlineUsers.includes(selectedUser._id) ? "Online now" : "Offline"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setSelectedUser(null)}
          className="rounded-xl border border-white/10 bg-base-200/70 p-2 text-base-content/70 transition hover:bg-base-300"
        >
          <X className="size-4 text-light" />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;
