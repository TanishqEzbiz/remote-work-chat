"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ChatPage() {
  const [users, setUsers] = useState([]);
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("online");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // ✅ Read localStorage only on client
  useEffect(() => {
    setCurrentUser(localStorage.getItem("user"));
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    fetchUsers(); // ✅ sirf first load pe
  }, [currentUser]);
 const fetchUsers = async () => {
  const res = await fetch("/api/users", {
    cache: "no-store", // ✅ IMPORTANT
  });

  const data = await res.json();

  const filtered = data.filter((u) => u.email !== currentUser);
  setUsers(filtered);
};

  const updateStatus = async (newStatus) => {
    setShowStatusMenu(false);

    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: `Change status to ${newStatus}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#22c55e",
    });

    if (!confirm.isConfirmed) return;

    await fetch("/api/live", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: currentUser,
        status: newStatus, // ✅ only status
      }),
    });

    setStatus(newStatus); // local state update
    fetchUsers();
  };

  const updateTask = async () => {
    const { value } = await Swal.fire({
      title: "Update Task",
      input: "text",
      inputPlaceholder: "What are you working on?",
      showCancelButton: true,
      confirmButtonColor: "#22c55e",
    });

    if (!value) return;

    await fetch("/api/live", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: currentUser,
        task: value,
        status,
      }),
    });

    setTask(value);
    fetchUsers();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-black text-white">

      {/* NAVBAR */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-8 backdrop-blur-md bg-white/5 relative z-50">

        <h1 className="text-xl font-semibold">Remote Dashboard</h1>

        <div className="flex items-center gap-6 relative">

          {/* UPDATE TASK BUTTON */}
          <button
            onClick={updateTask}
            className="text-sm border border-green-500 text-green-500 px-4 py-1 rounded-full hover:bg-green-500 hover:text-black transition"
          >
            Update Task
          </button>

          {/* STATUS DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setShowStatusMenu(!showStatusMenu)}
              className={`px-4 py-1 rounded-full text-sm border transition ${status === "online"
                ? "border-green-500 text-green-500"
                : status === "onleave" //aa
                  ? "border-yellow-500 text-yellow-500"
                  : "border-gray-500 text-gray-500"
                }`}
            >
              Status
            </button>

            {showStatusMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-black border border-neutral-700 rounded-lg shadow-lg z-40">
                {["online", "offline", "onleave"].map((s) => (
                  <div
                    key={s}
                    onClick={() => updateStatus(s)}
                    className="px-4 py-2 hover:bg-neutral-800 cursor-pointer text-sm capitalize"
                  >
                    {s}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PROFILE */}
          <div className="relative">
            <div
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center font-bold">
                {currentUser?.[0]?.toUpperCase()}
              </div>
              <span className="text-sm">{currentUser}</span>
            </div>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-black border border-neutral-700 rounded-lg shadow-lg z-40">
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* USERS LIST */}
      <div className="p-8 space-y-5 relative z-0">

        {users.map((user) => (
          <div
            key={user._id}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center gap-5 hover:bg-white/10 transition"
          >

            <img
              src={user.photo || "/default-avatar.png"}
              className="w-16 h-16 rounded-full object-cover border border-neutral-700"
            />

            <div className="flex-1">
              <div className="text-lg font-semibold">
                {user.name}
              </div>

              {/* MARQUEE TASK */}
              <div className="text-sm text-gray-400 overflow-hidden w-full relative">
                <div className="animate-marquee whitespace-nowrap">
                  {user.status === "onleave"
                    ? "On Leave"
                    : user.task && !["online", "offline", "onleave"].includes(user.task.toLowerCase())
                      ? user.task
                      : "No Task Assigned"}                </div>
              </div>
            </div>

            <span
              className={`px-4 py-1 rounded-full text-sm border capitalize ${user.status === "online"
                ? "border-green-500 text-green-500"
                : user.status === "onleave"
                  ? "border-yellow-500 text-yellow-500"
                  : "border-gray-500 text-gray-500"
                }`}
            >
              {user.status}
            </span>

          </div>
        ))}

      </div>

      {/* MARQUEE STYLE */}
      <style jsx>{`
        .animate-marquee {
          display: inline-block;
          padding-left: 100%;
          animation: marquee 15s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}