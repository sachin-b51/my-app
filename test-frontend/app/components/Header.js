
"use client";

import { useState, useEffect } from "react";
import {
  House,
  CircleHelp,
  BookOpen,
  MonitorPlay,
  Phone,
  ChevronDown,
  ChevronRight,
  FileText,
  Lock,
  Sparkles,
  Menu,
  X,
  User,
} from "lucide-react";
import Link from "next/link";
import LoginPage from "../LoginPage/page";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileMockTestsOpen, setMobileMockTestsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [dbExams, setDbExams] = useState([]);
  const [totalTestsCount, setTotalTestsCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState("");

  // Sync login status from localStorage and storage events
  useEffect(() => {
    function checkLoginStatus() {
      const loggedIn = typeof window !== "undefined" && localStorage.getItem("userLoggedIn") === "true";
      const name = typeof window !== "undefined" ? localStorage.getItem("studentName") || "Student" : "Student";
      setIsLoggedIn(loggedIn);
      setStudentName(name);
    }

    checkLoginStatus();
    window.addEventListener("storage", checkLoginStatus);
    return () => window.removeEventListener("storage", checkLoginStatus);
  }, []);

  useEffect(() => {
    async function fetchExams() {
      try {
        const res = await fetch(`${apiBaseUrl}/lms/test-series`);
        const data = await res.json();
        if (data.success && Array.isArray(data.exams)) {
          setDbExams(data.exams);
          const total = data.exams.reduce((acc, exam) => {
            const examPapers = (exam.subjects || []).reduce((sAcc, sub) => {
              return sAcc + (sub.classifications || []).reduce((cAcc, cl) => {
                return cAcc + (cl.papers?.length > 0 ? cl.papers.length : (cl.count || 0));
              }, 0);
            }, 0);
            return acc + examPapers;
          }, 0);
          setTotalTestsCount(total);
        }
      } catch (err) {
        // Fallback gracefully
      }
    }
    fetchExams();
  }, []);

  const openLogin = () => {
    setIsMobileMenuOpen(false);
    setIsLoginOpen(true);
  };
  const closeLogin = () => setIsLoginOpen(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto w-full max-w-[1340px] px-3 sm:px-4">
          <div className="flex h-16 items-center justify-between xl:justify-center xl:gap-3">

            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl border-2 border-gray-200 p-1">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-blue-700 text-lg sm:text-xl font-bold text-white">
                  PD
                </div>
              </div>

              <div className="leading-tight">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 underline decoration-4 decoration-blue-600 underline-offset-4">
                  Pahal Design
                </h1>

                <p className="whitespace-nowrap text-[11px] sm:text-xs font-bold tracking-wide text-slate-500">
                  Online Test Series
                </p>
              </div>
            </Link>

            {/* Desktop Navigation (Laptop / Big Screen: Exact written values preserved) */}
            <div className="hidden xl:flex items-center gap-2 text-sm font-medium text-slate-600">

              {/* Home */}
              <Link
                href="/"
                className="flex items-center gap-2 px-3 py-4 hover:text-blue-600"
              >
                <House size={17} />
                <span>Home</span>
              </Link>

              {/* About */}
              <Link
                href="/about"
                className="flex items-center gap-2 px-3 py-4 hover:text-blue-600"
              >
                <CircleHelp size={17} />
                <span>About</span>
              </Link>

              {/* Mock Tests */}
              <div className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-blue-50 hover:text-blue-600"
                >
                  <FileText size={17} />
                  <span className="text-center leading-6">
                    Mock
                    Tests
                  </span>
                  <ChevronDown
                    size={13}
                    className="transition-transform group-hover:rotate-180"
                  />
                </button>

                <div className="absolute left-0 top-full z-50 hidden w-[260px] overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-xl group-hover:block">
                  <Link
                    href="/"
                    className="flex items-center justify-between border-b border-slate-100 px-5 py-2 font-bold text-slate-800 hover:bg-blue-50"
                  >
                    <span className="flex items-center gap-3">
                      <FileText size={13} className="text-blue-600" />
                      <span className="text-xs">All Mock Tests</span>
                    </span>

                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                      {totalTestsCount || 437}
                    </span>
                  </Link>

                  <p className="px-5 pt-2 text-xs font-bold tracking-wide text-slate-400">
                    EXAM CATEGORIES
                  </p>

                  {(dbExams.length > 0
                    ? dbExams.map((e) => ({
                      name: `${e.name} Mocks`,
                      examName: e.name,
                      count:
                        (e.subjects || []).reduce(
                          (sAcc, sub) =>
                            sAcc +
                            (sub.classifications || []).reduce(
                              (cAcc, cl) =>
                                cAcc +
                                (cl.papers?.length > 0 ? cl.papers.length : (cl.count || 0)),
                              0
                            ),
                          0
                        ) || e.count || 0,
                    }))
                    : [
                      { name: "CEED Mocks", examName: "CEED", count: 9 },
                      { name: "CUET UG Mocks", examName: "CUET UG", count: 356 },
                      { name: "GK & Current Affairs Mocks", examName: "GK & Current Affairs", count: 43 },
                      { name: "NID Mocks", examName: "NID", count: 2 },
                      { name: "NIFT Mocks", examName: "NIFT", count: 14 },
                      { name: "UCEED Mocks", examName: "UCEED", count: 13 },
                    ]
                  ).map((item) => (
                    <Link
                      key={item.name}
                      href={`/?exam=${encodeURIComponent(item.examName)}`}
                      className="flex items-center justify-between border-b border-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <span>{item.name}</span>
                      <span className="rounded-full border border-blue-500 px-2 py-0.5 text-xs font-bold text-blue-600">
                        {item.count}
                      </span>
                    </Link>
                  ))}

                  <a
                    href="#previous-year-papers"
                    className="flex items-center gap-3 px-5 py-2 font-bold text-amber-700 hover:bg-amber-50"
                  >
                    <span className="text-lg">✧</span>
                    <span className="flex-1 whitespace-nowrap text-xs">
                      Prev. Year Paper (PYQ)
                    </span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs">
                      PYQ
                    </span>
                  </a>
                </div>
              </div>

              {/* Study Resources */}
              <div className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-3 px-3 py-4 hover:text-blue-600"
                >
                  <BookOpen size={17} />
                  <span className="text-center leading-6">
                    Study
                    Resources
                  </span>
                  <ChevronDown
                    size={13}
                    className="transition-transform group-hover:rotate-180"
                  />
                </button>

                <div className="absolute left-0 top-full z-50 hidden w-[260px] overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-xl group-hover:block">

                  {/* Paid Membership:*/}
                  <button
                    type="button"
                    onClick={openLogin}
                    className="flex w-full items-center gap-3 border-b border-slate-100 px-5 py-3 text-left font-bold text-slate-800 hover:bg-blue-50"
                  >
                    <span className="shrink-0 rounded-md bg-blue-50 p-2 text-blue-400">
                      <Lock size={14} />
                    </span>

                    <span className="min-w-0 text-sm font-medium">
                      <span className="block whitespace-nowrap">
                        Paid Membership
                      </span>
                      <span className="block text-xs text-slate-400">
                        Premium Notes &amp; solved guides
                      </span>
                    </span>
                  </button>

                  {/* Study Material */}
                  <button
                    type="button"
                    onClick={openLogin}
                    className="flex w-full items-center gap-3 border-b border-slate-100 px-5 py-3 text-left font-bold text-slate-800 hover:bg-blue-50"
                  >
                    <span className="shrink-0 rounded-md bg-amber-50 p-2 text-amber-400">
                      <Sparkles size={13} />
                    </span>

                    <span className="min-w-0 text-sm font-medium">
                      <span className="block whitespace-nowrap">
                        Study Material
                      </span>
                      <span className="block text-xs text-slate-400">
                        Open Access Seats &amp; Syllabus
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Online Classes: opens login */}
              <button
                type="button"
                onClick={openLogin}
                className="flex items-center gap-3 px-3 py-4 hover:text-blue-600"
              >
                <MonitorPlay size={17} />
                <span className="text-center leading-6">
                  Online
                  Classes
                </span>
              </button>

              {/* Contact */}
              <Link
                href="/contact"
                className="flex items-center gap-2 px-3 py-4 hover:text-blue-600"
              >
                <Phone size={17} />
                <span>Contact</span>
              </Link>

              {/* If user is logged in, show Student Dashboard button; otherwise show Sign In & Create Account */}
              {isLoggedIn ? (
                <Link
                  href="/student-dashboard"
                  className="ml-2 flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-center text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <User size={16} />
                  <span>Student Dashboard</span>
                </Link>
              ) : (
                <>
                  {/* Sign In: opens login */}
                  <button
                    type="button"
                    onClick={openLogin}
                    className="px-3 py-3 text-center hover:text-blue-600 hover:cursor-pointer"
                  >
                    Sign In
                  </button>

                  {/* Create Account: opens login */}
                  <button
                    type="button"
                    onClick={openLogin}
                    className="ml-1 flex h-14 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 text-center font-bold leading-6 text-white shadow-sm transition-colors hover:bg-blue-700 hover:cursor-pointer"
                  >
                    <span>Create Account</span>
                  </button>
                </>
              )}
            </div>

            {/* Mobile & Tablet Controls (< xl) */}
            <div className="flex items-center gap-2 xl:hidden">
              {isLoggedIn ? (
                <Link
                  href="/student-dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <User size={14} />
                  <span>Dashboard</span>
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={openLogin}
                    className="hidden sm:inline-flex items-center rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-600 hover:cursor-pointer"
                  >
                    Sign In
                  </button>

                  <button
                    type="button"
                    onClick={openLogin}
                    className="hidden sm:inline-flex items-center rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Create Account
                  </button>
                </>
              )}

              {/* Hamburger Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity xl:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile & Tablet Slide-out Drawer */}
      <div
        className={`fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[340px] sm:max-w-[380px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out xl:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white">
              PD
            </div>
            <div>
              <span className="block text-sm font-extrabold text-slate-900">Pahal Design</span>
              <span className="block text-[10px] font-bold text-slate-400">Online Test Series</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {/* Home */}
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <House size={18} className="text-slate-400" />
            <span>Home</span>
          </Link>

          {/* About */}
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <CircleHelp size={18} className="text-slate-400" />
            <span>About</span>
          </Link>

          {/* Mock Tests Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileMockTestsOpen(!mobileMockTestsOpen)}
              className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <span className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400" />
                <span>Mock Tests</span>
              </span>
              <ChevronRight
                size={16}
                className={`text-slate-400 transition-transform duration-200 ${mobileMockTestsOpen ? "rotate-90" : ""
                  }`}
              />
            </button>

            {mobileMockTestsOpen && (
              <div className="my-1 space-y-1 rounded-xl bg-slate-50 p-2 text-xs">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 font-bold text-slate-800 hover:bg-white hover:text-blue-600"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={13} className="text-blue-600" />
                    <span>All Mock Tests</span>
                  </span>
                  <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {totalTestsCount || 437}
                  </span>
                </Link>

                <p className="px-3 pt-2 text-[10px] font-bold tracking-wide text-slate-400">
                  EXAM CATEGORIES
                </p>

                {(dbExams.length > 0
                  ? dbExams.map((e) => ({
                    name: `${e.name} Mocks`,
                    examName: e.name,
                    count:
                      (e.subjects || []).reduce(
                        (sAcc, sub) =>
                          sAcc +
                          (sub.classifications || []).reduce(
                            (cAcc, cl) =>
                              cAcc +
                              (cl.papers?.length > 0 ? cl.papers.length : (cl.count || 0)),
                            0
                          ),
                        0
                      ) || e.count || 0,
                  }))
                  : [
                    { name: "CEED Mocks", examName: "CEED", count: 9 },
                    { name: "CUET UG Mocks", examName: "CUET UG", count: 356 },
                    { name: "GK & Current Affairs Mocks", examName: "GK & Current Affairs", count: 43 },
                    { name: "NID Mocks", examName: "NID", count: 2 },
                    { name: "NIFT Mocks", examName: "NIFT", count: 14 },
                    { name: "UCEED Mocks", examName: "UCEED", count: 13 },
                  ]
                ).map((item) => (
                  <Link
                    key={item.name}
                    href={`/?exam=${encodeURIComponent(item.examName)}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-medium text-slate-600 hover:bg-white hover:text-blue-600"
                  >
                    <span>{item.name}</span>
                    <span className="rounded-full border border-blue-500 px-1.5 py-0.2 text-[10px] font-bold text-blue-600">
                      {item.count}
                    </span>
                  </Link>
                ))}

                <a
                  href="#previous-year-papers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 font-bold text-amber-700 hover:bg-amber-100/60"
                >
                  <span>Prev. Year Paper (PYQ)</span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px]">
                    PYQ
                  </span>
                </a>
              </div>
            )}
          </div>

          {/* Study Resources Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
              className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <span className="flex items-center gap-3">
                <BookOpen size={18} className="text-slate-400" />
                <span>Study Resources</span>
              </span>
              <ChevronRight
                size={16}
                className={`text-slate-400 transition-transform duration-200 ${mobileResourcesOpen ? "rotate-90" : ""
                  }`}
              />
            </button>

            {mobileResourcesOpen && (
              <div className="my-1 space-y-1 rounded-xl bg-slate-50 p-2">
                <button
                  type="button"
                  onClick={openLogin}
                  className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left hover:bg-white"
                >
                  <span className="rounded-md bg-blue-50 p-2 text-blue-500">
                    <Lock size={14} />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">
                      Paid Membership
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      Premium Notes &amp; solved guides
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={openLogin}
                  className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left hover:bg-white"
                >
                  <span className="rounded-md bg-amber-50 p-2 text-amber-500">
                    <Sparkles size={14} />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">
                      Study Material
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      Open Access Seats &amp; Syllabus
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Online Classes */}
          <button
            type="button"
            onClick={openLogin}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <MonitorPlay size={18} className="text-slate-400" />
            <span>Online Classes</span>
          </button>

          {/* Contact */}
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Phone size={18} className="text-slate-400" />
            <span>Contact</span>
          </Link>
        </div>

        {/* Drawer Footer Actions */}
        <div className="border-t border-slate-100 p-4 space-y-3 bg-slate-50/70">
          {isLoggedIn ? (
            <Link
              href="/student-dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              <User size={16} />
              <span>Go to Student Dashboard</span>
            </Link>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={openLogin}
                className="flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={openLogin}
                className="flex h-11 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Create Account
              </button>
            </div>
          )}

          <a
            href="https://wa.me/918750591056"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
          >
            <Phone size={14} />
            <span>WhatsApp +91 8750591056</span>
          </a>
        </div>
      </div>

      {/* Login popup */}
      <LoginPage
        isOpen={isLoginOpen}
        onClose={closeLogin}
        onLoginSuccess={() => {
          setIsLoggedIn(true);
          const name = typeof window !== "undefined" ? localStorage.getItem("studentName") || "Student" : "Student";
          setStudentName(name);
        }}
      />
    </>
  );
}

export default Header;
