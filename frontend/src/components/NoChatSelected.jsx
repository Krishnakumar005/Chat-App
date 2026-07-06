import Logo from "../assets/logo_icon.svg";

const NoChatSelected = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-light p-8 sm:p-16">
      <div className="max-w-lg rounded-[2rem] border border-[#F6F7EB]/10 bg-dark p-8 text-center shadow-2xl">
        <div className="mb-2 flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-[1.75rem]">
            <img src={Logo} className="h-10 w-10" alt="PulseChat" />
          </div>
        </div>

        <h2 className="text-3xl font-semibold">Start your next conversation</h2>
        {/* Replaced text-base-content/70 with text-gray-400 */}
        <p className="mt-3 text-gray-400">
          Select a contact from the sidebar to begin chatting with a clean, modern experience.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          <span className="rounded-xl border-2 border-[#E94F37]/20 bg-[#E94F37]/10 px-4 py-2 text-[#E94F37] font-semibold">Instant replies</span>
          <span className="rounded-xl border-2 border-light bg-[#393E41]/10 px-4 py-2 text-light font-semibold">Rich media</span>
          <span className="rounded-xl border border-[#F6F7EB]/30 bg-[#F6F7EB] px-4 py-2 text-[#393E41] font-semibold">Secure chats</span>
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;