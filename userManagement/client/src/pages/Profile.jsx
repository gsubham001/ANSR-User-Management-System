import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setApiError("");
        const response = await api.get("/user/profile");
        setUser(response.data.user);
      } catch (error) {
        // Expired/invalid token should send the user back to login.
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }

        setApiError(error.response?.data?.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const formattedDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "-";

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-800" />
      </div>
    );
  }

  if (apiError) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl ring-1 ring-slate-200">
          <p className="text-red-600">{apiError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200 sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-900 text-xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{user?.name}</h1>
            <p className="text-sm text-slate-500">Account overview</p>
          </div>
        </div>

        <div className="space-y-3 rounded-xl bg-slate-50 p-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Email
            </p>
            <p className="text-sm font-medium text-slate-800">{user?.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Member Since
            </p>
            <p className="text-sm font-medium text-slate-800">
              {formattedDate}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          type="button"
          className="mt-6 w-full rounded-xl bg-blue-900 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-800"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
