import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.08),_transparent_45%)]">
      <ChatHeader />

      <div className="flex-1 space-y-4 overflow-y-auto bg-light p-4 sm:p-6">
        {messages.map((message) => {
          const isOwn = message.senderId === authUser._id;

          return (
            <div key={message._id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`} ref={messageEndRef}>
              <div className={`flex max-w-[85%] items-end gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
                <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-100">
                  <img
                    src={
                      isOwn
                        ? authUser.profilePic || "/avatar.png"
                        : selectedUser.profilePic || "/avatar.png"
                    }
                    alt="profile"
                    className="size-full object-cover"
                  />
                </div>

                <div className={`rounded-xl px-4 py-2 shadow-sm ${isOwn ? "bg-primary text-white" : "bg-white/95 text-gray-800 border border-gray-100"}`}>
                  {message.image && (
                    <img src={message.image} alt="Attachment" className="mb-1 max-w-[220px] rounded-xl" />
                  )}
                  {message.text && <p className="text-sm leading-6">{message.text}</p>}
                  <p className={`mt-1 text-[11px] ${isOwn ? "text-white/75" : "text-gray-500"}`}>
                    {formatMessageTime(message.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <MessageInput />
    </div>
  );
};
export default ChatContainer;