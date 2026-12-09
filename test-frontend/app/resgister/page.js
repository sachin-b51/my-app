
"use client";

import { useEffect, useState } from "react";
import {
  registerStudent,
  fetchPublicTestCatalog,
  selectTestAndAutoAdmit,
  redirectToStudentPortal,
} from "../../lib/lmsApi";

export default function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTestId, setSelectedTestId] = useState("");
  const [availableTests, setAvailableTests] = useState([]);
  const [loadingTests, setLoadingTests] = useState(true);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [registeredInfo, setRegisteredInfo] = useState(null);

  useEffect(() => {
    const paramPaperId =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("paperId") || ""
        : "";
    if (paramPaperId) {
      setSelectedTestId(String(paramPaperId));
    }

    let active = true;
    fetchPublicTestCatalog()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.tests) ? res.tests : [];
        setAvailableTests(list);
        if (!paramPaperId && list.length === 1) {
          setSelectedTestId(String(list[0].id));
        }
      })
      .catch(() => {
        if (active) setAvailableTests([]);
      })
      .finally(() => {
        if (active) setLoadingTests(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedTestObj = availableTests.find((t) => String(t.id) === String(selectedTestId)) || null;

  async function handleLogin(event) {
    event.preventDefault();
    setErrorMsg("");
    if (!selectedTestId) {
      setErrorMsg("Please select a test from the list.");
      return;
    }
    setSubmitting(true);

    try {
      const regRes = await registerStudent({
        name: username,
        email,
        contact: phone,
        password,
      });

      const admitRes = await selectTestAndAutoAdmit(selectedTestId);

      setRegisteredInfo({
        student: regRes.student,
        admission: admitRes.admission,
        test: admitRes.test || selectedTestObj,
      });
    } catch (err) {
      setErrorMsg(err.message || "Registration failed. Please verify your details.");
    } finally {
      setSubmitting(false);
    }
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

        {registeredInfo ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="font-bold text-base">Registration &amp; Enrollment Successful!</p>
              <p className="mt-1">
                Welcome, <strong>{registeredInfo.student?.name}</strong> (Student ID:{" "}
                <strong>{registeredInfo.student?.student_id}</strong>)
              </p>
              <p className="mt-1 text-xs text-emerald-800">
                Course: <strong>{registeredInfo.admission?.course || registeredInfo.test?.course_name}</strong>
                {" • "}
                Batch: <strong>{registeredInfo.admission?.batch_name || registeredInfo.test?.batch_name || "Default 2026"}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => redirectToStudentPortal()}
              className="h-12 w-full cursor-pointer rounded bg-[#2d5975] text-base font-bold text-white shadow-md transition hover:bg-[#21465f]"
            >
              Go to Student Panel Dashboard →
            </button>

            {selectedTestId && (
              <button
                type="button"
                onClick={() => redirectToStudentPortal(selectedTestId)}
                className="h-11 w-full cursor-pointer rounded border border-slate-300 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Open Selected Test Directly
              </button>
            )}
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            {errorMsg && (
              <div className="mb-4 rounded border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                {errorMsg}
              </div>
            )}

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

            {/* Select Admin-Uploaded Test */}
            <div className="mb-5">
              <label htmlFor="testSelect" className={labelClass}>
                Select Test
              </label>
              <select
                id="testSelect"
                value={selectedTestId}
                onChange={(e) => setSelectedTestId(e.target.value)}
                required
                disabled={loadingTests}
                className={inputClass}
              >
                <option value="">
                  {loadingTests ? "Loading available tests..." : "Select a test"}
                </option>
                {availableTests.map((t) => (
                  <option key={t.id} value={String(t.id)}>
                    {t.title} — {t.course_name}
                    {t.batch_name ? ` (${t.batch_name})` : ""}
                  </option>
                ))}
              </select>
              {selectedTestObj && (
                <p className="mt-1.5 text-xs font-medium text-blue-700">
                  Course: <strong>{selectedTestObj.course_name}</strong>
                  {" • "}
                  Batch: <strong>{selectedTestObj.batch_name || `${selectedTestObj.course_name} 2026`}</strong>
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mb-6">
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
                className={inputClass}
              />
            </div>




            {/* Register Button */}
            <button
              type="submit"
              disabled={submitting}
              className="h-14 w-full rounded bg-[#2d5975] text-base font-bold text-white shadow-md transition hover:bg-[#21465f] active:scale-[0.99] disabled:opacity-60"
            >
              {submitting ? "CREATING ACCOUNT..." : "REGISTER & LAUNCH TEST"}
            </button>

            <p className="mt-3 text-center font-semibold text-orange-500">
              Creates your LMS Student Account &amp; enrolls you in the selected test&apos;s course &amp; batch
            </p>

          </form>
        )}
      </section>
    </main>
  );
}
