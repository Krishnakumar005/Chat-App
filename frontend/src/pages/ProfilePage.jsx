import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8  backdrop-blur-sm">
      <div className="w-full rounded-[2rem] border border-dark bg-dark p-6 shadow-[0_30px_80px_rgba(15,23,42,0.25)] backdrop-blur-xl sm:p-8">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Profile</h1>
          <p className="mt-2 text-base-content/70">Your profile details and account overview.</p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="relative">
            <img
              src={selectedImg || authUser.profilePic || "/avatar.png"}
              alt="Profile"
              className="size-32 rounded-full border-4 border-base-200 object-cover shadow-lg"
            />
            <label
              htmlFor="avatar-upload"
              className={`absolute bottom-0 right-0 cursor-pointer rounded-full bg-primary p-2.5 text-primary-content shadow-lg transition-all hover:scale-105 ${isUpdatingProfile ? "pointer-events-none animate-pulse" : ""}`}
            >
              <Camera className="h-5 w-5" />
              <input type="file" id="avatar-upload" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isUpdatingProfile} />
            </label>
          </div>
          <p className="text-sm text-base-content/60">{isUpdatingProfile ? "Uploading..." : "Tap the camera to update your photo"}</p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-base-200/70 p-4">
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <User className="h-4 w-4" />
              Full Name
            </div>
            <p className="mt-2 font-medium">{authUser?.fullName}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-base-200/70 p-4">
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <Mail className="h-4 w-4" />
              Email Address
            </div>
            <p className="mt-2 font-medium">{authUser?.email}</p>
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-base-200/70 p-5">
          <h2 className="mb-4 text-lg font-medium">Account information</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-base-300/70 py-2">
              <span className="text-base-content/60">Member Since</span>
              <span>{authUser.createdAt?.split("T")[0]}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-base-content/60">Account Status</span>
              <span className="font-semibold text-emerald-500">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
