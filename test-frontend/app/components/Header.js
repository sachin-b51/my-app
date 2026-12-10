
"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  User,
  Phone,
} from "lucide-react";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LoginPage from "../LoginPage/page";

import {
  fetchStudentMe,
  redirectToStudentPortal,
} from "../../lib/lmsApi";

function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState("");

  // Check login status
  useEffect(() => {
    let active = true;

    async function checkLoginStatus() {
      try {
        const res = await fetchStudentMe();

        if (active && res.success && res.student) {
          setIsLoggedIn(true);
          setStudentName(res.student.name || "Student");
        } else if (active) {
          setIsLoggedIn(false);
          setStudentName("");
        }
      } catch {
        if (active) {
          setIsLoggedIn(false);
          setStudentName("");
        }
      }
    }

    checkLoginStatus();

    return () => {
      active = false;
    };
  }, []);

  // Open login modal
  const openLogin = () => {
    setIsMobileMenuOpen(false);
    setIsLoginOpen(true);
  };

  const closeLogin = () => {
    setIsLoginOpen(false);
  };

  // Scroll to Exams section
  const scrollToExams = () => {
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("exams")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Scroll to Why Choose section
  const scrollToWhy = () => {
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("why")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Scroll to FAQ section
  const scrollToFaq = () => {
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("faq")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Dashboard button movement
  const moveDashboardButton = (event) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const button = event.currentTarget;
    const bounds = button.getBoundingClientRect();

    const x = Math.max(
      -8,
      Math.min(
        8,
        (event.clientX - (bounds.left + bounds.width / 2)) * 0.12
      )
    );

    const y = Math.max(
      -6,
      Math.min(
        6,
        (event.clientY - (bounds.top + bounds.height / 2)) * 0.12
      )
    );

    button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const resetDashboardButton = (event) => {
    event.currentTarget.style.transform = "";
  };

  // Lock body scroll when mobile menu opens
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu with Escape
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
      {/* HEADER */}
      <nav className="fixed top-0 z-50 h-16 w-full border-b border-white/40 shadow-lg backdrop-blur-3xl backdrop-saturate-110">

        <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6">

          <div className="flex h-16 items-center justify-between gap-3">

            {/* LEFT SIDE - BRAND LOGO */}
            <Link
              href="/"
              className="flex shrink-0 items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo%20pahal.jpg.jpeg"
                alt="Pahal Design"
                className="h-16 w-30"
              />
            </Link>

            {/* CENTER - DESKTOP NAVIGATION */}
            <div className="hidden flex-1 items-center justify-center gap-7 text-sm font-semibold lg:flex">

              {/* HOME */}
              <Link
                href="/"
                className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
              >
                Home
              </Link>

              {/* WHY CHOOSE */}
              <button
                type="button"
                onClick={scrollToExams}
                className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
              >
                Exams
              </button>

              {/* WHY CHOOSE */}
              <button
                type="button"
                onClick={scrollToWhy}
                className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
              >
                Why Choose
              </button>

              {/* FAQ */}
              <button
                type="button"
                onClick={scrollToFaq}
                className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
              >
                FAQ
              </button>

              {/* SIGN IN */}
              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={openLogin}
                  className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
                >
                  Sign In
                </button>
              )}

              {/*
              <Link href="/about">About</Link>
              <Link href="/mock-test">Mock Tests</Link>

              <Link href="/student-dashboard/free-resources">
                Study Resources
              </Link>

              <button onClick={openLogin}>
                Online Classes
              </button>

              <Link href="/contact">Contact</Link>
              */}
            </div>

            {/* RIGHT SIDE - ACTIONS */}
            <div className="hidden shrink-0 items-center justify-end gap-3 lg:flex">

              <ThemeToggle />

              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => redirectToStudentPortal()}
                  onPointerMove={moveDashboardButton}
                  onPointerLeave={resetDashboardButton}
                  onPointerCancel={resetDashboardButton}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-500"
                >
                  <User size={18} />

                  <span>
                    Go to Student Panel
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openLogin}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Create Account
                </button>
              )}
            </div>

            {/* MOBILE CONTROLS */}
            <div className="flex items-center gap-2 lg:hidden">

              <ThemeToggle />

              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={openLogin}
                  className="hidden rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white sm:inline-flex"
                >
                  Sign In
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setIsMobileMenuOpen(!isMobileMenuOpen)
                }
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
              >
                {isMobileMenuOpen ? (
                  <X size={20} />
                ) : (
                  <Menu size={20} />
                )}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* MOBILE MENU BACKDROP */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* MOBILE MENU */}
      <div
        className={`fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${isMobileMenuOpen
          ? "translate-x-0"
          : "translate-x-full"
          }`}
      >

        {/* MOBILE HEADER */}
        <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white">
              PD
            </div>

            <span className="font-bold text-slate-900">
              Pahal Design
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="flex-1 space-y-2 overflow-y-auto p-4 text-sm font-medium">

          {/* HOME */}
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex w-full items-center rounded-xl px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600"
          >
            Home
          </Link>

          {/* WHY CHOOSE */}
          <button
            type="button"
            onClick={scrollToWhy}
            className="flex w-full items-center rounded-xl px-4 py-3 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-600"
          >
            Why Choose Pahal Design
          </button>

          {/* FAQ */}
          <button
            type="button"
            onClick={scrollToFaq}
            className="flex w-full items-center rounded-xl px-4 py-3 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-600"
          >
            Frequently Asked Questions
          </button>

          {/*
          <Link href="/about">About</Link>
          <Link href="/mock-test">Mock Tests</Link>

          <Link href="/student-dashboard/free-resources">
            Study Resources
          </Link>

          <button onClick={openLogin}>
            Online Classes
          </button>

          <Link href="/contact">Contact</Link>
          */}
        </div>

        {/* MOBILE BOTTOM ACTIONS */}
        <div className="space-y-3 border-t border-slate-100 bg-slate-50/70 p-4">

          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                redirectToStudentPortal();
              }}
              onPointerMove={moveDashboardButton}
              onPointerLeave={resetDashboardButton}
              onPointerCancel={resetDashboardButton}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-xs font-bold text-white"
            >
              <User size={16} />
              Go to Student Panel
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">

              <button
                type="button"
                onClick={openLogin}
                className="flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700"
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={openLogin}
                className="flex h-11 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white"
              >
                Create Account
              </button>

            </div>
          )}

          {/* WHATSAPP */}
          <a
            href="https://wa.me/918750591056"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
          >
            <Phone size={14} />
            WhatsApp +91 8750591056
          </a>
        </div>
      </div>

      {/* LOGIN MODAL */}
      <LoginPage
        isOpen={isLoginOpen}
        onClose={closeLogin}
        onLoginSuccess={(studentObj) => {
          setIsLoggedIn(true);
          setStudentName(studentObj?.name || "Student");
        }}
      />
    </>
  );
}

export default Header;
