"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  BarChart2,
  User,
  Sparkles,
  GraduationCap,
  Bell,
  LogOut,
  Video,
} from "lucide-react";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

export default function StudentDashboardLayout({ children }) {
  const pathname = usePathname();
  const [student, setStudent] = useState({
    name: "Sachin Kumar",
    plan: "Free Plan",
  });

  useEffect(() => {
    async function loadStudent() {
      try {
        const res = await fetch(`${apiBaseUrl}/lms/student-dashboard`);
        const data = await res.json();
        if (data.success && data.student) {
          setStudent(data.student);
          if (data.student.name) {
            localStorage.setItem("userLoggedIn", "true");
            localStorage.setItem("studentName", data.student.name);
            window.dispatchEvent(new Event("storage"));
          }
        }
      } catch (err) {
        // Fallback gracefully
      }
    }
    loadStudent();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userLoggedIn");
    localStorage.removeItem("studentName");
    window.dispatchEvent(new Event("storage"));
    window.location.href = "/";
  };

  // Dedicated routes for each button
  const menuItems = [
    { href: "/student-dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/student-dashboard/mock-test", label: "Mock Tests", icon: FileText },
    { href: "/student-dashboard/materials", label: "Study Material", icon: BookOpen },
    { href: "/student-dashboard/free-resources", label: "Free Resources", icon: Sparkles },
    { href: "/student-dashboard/results", label: "My Results", icon: BarChart2 },
    { href: "/student-dashboard/profile", label: "My Profile", icon: User },
    { href: "/student-dashboard/onlineclasses", label: "Online Classes", icon: Video },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-3.5 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl space-y-5 sm:space-y-6">

        {/* TOP BRAND HEADER */}
        <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white sm:p-5 shadow-sm lg:py-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <GraduationCap size={26} />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Pahal Test
              </h1>
              <p className="text-[10px] sm:text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Online Entrance Prep Platform
              </p>
            </div>
          </div>

          {/* Right Header Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
                <User size={20} />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-bold text-slate-800 leading-tight">{student.name}</p>
                <p className="text-[10px] text-slate-400">{student.plan}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* MAIN DASHBOARD BODY */}
        <div className="grid grid-cols-1 items-start gap-5 sm:gap-6 lg:grid-cols-12">

          {/* LEFT COLUMN: Student Profile & Navigation (4 Cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">

              {/* Profile Card */}
              <div className="flex flex-col items-center text-center pb-5 border-b border-slate-100">
                <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
                  <User size={34} />
                </div>
                <h2 className="mt-3 text-base sm:text-lg font-bold text-slate-900">
                  {student.name}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {student.plan}
                </p>
              </div>

              {/* Sidebar Menu Items (Each is a Next.js Link changing the URL) */}
              <nav className="mt-5 space-y-1.5" aria-label="Student Navigation">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  // Exact match for dashboard, or startsWith for subroutes
                  const isActive =
                    item.href === "/student-dashboard"
                      ? pathname === "/student-dashboard"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                {/* Upgrade Button */}
                <div className="pt-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ml-3">
                      <Sparkles size={15} />
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 ">
                      Upgrade Your Preparation
                    </h3>
                  </div>

                  <Link
                    href="/about"
                    className="mt-3 inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 ml-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition"
                  >
                    Explore Plans & Upgrade
                  </Link>
                </div>
              </nav>
            </div>
          </aside>

          {/* RIGHT COLUMN: Nested Page Content */}
          <section className="lg:col-span-8 min-w-0 min-h-0 overflow-visible">
            {children}
          </section>

        </div>

      </div>
    </main>
  );
}
