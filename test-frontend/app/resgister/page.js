
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [batch, setBatch] = useState("");
  const [exam, setExam] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    const paperId = new URLSearchParams(
      window.location.search
    ).get("paperId");

    const nextPage = paperId
      ? `/instruction?paperId=${encodeURIComponent(paperId)}`
      : "/instruction";

    router.push(nextPage);
  }

  const inputClass =
    "h-12 w-full rounded border border-slate-300 bg-slate-100 px-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-800";

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-10"
      style={{
        backgroundColor: "#102b4d",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <section className="w-full max-w-[600px] rounded-md bg-white px-7 py-9 shadow-xl sm:px-11 sm:py-12">

        <h1 className="mb-6 border-b border-slate-200 pb-4 text-[23px] font-bold text-slate-900">
          Hey Learner
        </h1>

        <form onSubmit={handleLogin}>

          {/* Username */}
          <div className="mb-5">
            <label htmlFor="username" className={labelClass}>
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              className={inputClass}
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          {/* Phone */}
          <div className="mb-5">
            <label htmlFor="phone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              required
              className={inputClass}
            />
          </div>

          {/* Exam */}
          <div className="mb-5">
            <label htmlFor="exam" className={labelClass}>
              Select Exam
            </label>
            <select
              id="exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              required
              className={inputClass}
            >
              <option value="">Select your exam</option>
              <option value="NIFT">NIFT</option>
              <option value="NIT">NIT</option>
              <option value="FEED">FEED</option>
              <option value="NEED">NEED</option>
            </select>
          </div>

          {/* Batch */}
          <div className="mb-5">
            <label htmlFor="batch" className={labelClass}>
              Test Exam Batch
            </label>
            <input
              id="batch"
              type="text"
              placeholder="Enter your batch (e.g. 2026-27)"
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="mb-8">
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className={inputClass}
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="h-14 w-full rounded bg-[#2d5975] text-base font-bold text-white shadow-md transition hover:bg-[#21465f] active:scale-[0.99]"
          >
            LOGIN
          </button>

          <p className="mt-3 text-center font-semibold text-orange-500">
            Click Login To Proceed
          </p>

        </form>
      </section>
    </main>
  );
}
