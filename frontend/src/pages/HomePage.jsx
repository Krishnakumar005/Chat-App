import { useChatStore } from "../store/useChatStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-transparent px-3 py-4 sm:px-6 lg:px-8  backdrop-blur-sm">
      <div className="mx-auto flex h-[calc(100vh-6.5rem)] max-w-7xl overflow-hidden rounded-2xl shadow-[0_30px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <Sidebar />
        {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
      </div>
    </div>
  );
};
export default HomePage;
