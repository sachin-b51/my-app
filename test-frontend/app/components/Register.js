"use client";

import { useEffect, useRef, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import {
  registerStudent,
  fetchPublicTestCatalog,
  selectTestAndAutoAdmit,
  redirectToStudentPortal,
} from "../../lib/lmsApi";

export default function Register({ isOpen, onClose, paperId = null }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTestId, setSelectedTestId] = useState("");
  const [availableTests, setAvailableTests] = useState([]);
  const [loadingTests, setLoadingTests] = useState(false);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [registeredInfo, setRegisteredInfo] = useState(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    setRegisteredInfo(null);
    setErrorMsg("");

    const queryPaperId =
      paperId ||
      (typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("paperId") || ""
        : "");
    if (queryPaperId) {
      setSelectedTestId(String(queryPaperId));
    }

    let active = true;
    setLoadingTests(true);
    fetchPublicTestCatalog()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.tests) ? res.tests : [];
        setAvailableTests(list);
        if (!queryPaperId && list.length === 1) {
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
  }, [isOpen, paperId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onCloseRef.current) onCloseRef.current();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedTestObj = availableTests.find((t) => String(t.id) === String(selectedTestId)) || null;

  async function handleSubmit(event) {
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
      setErrorMsg(err.message || "Registration failed. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "h-9 w-full rounded-lg border border-slate-200 bg-slate-50/90 px-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15";

  const labelClass =
    "mb-1 block text-[11px] font-semibold tracking-wide text-slate-600";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-md"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <style>{`
        .register-dialog::-webkit-scrollbar { display: none; }
        @keyframes regModalPop {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .register-dialog {
          animation: regModalPop 0.24s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
      `}</style>

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-modal-title"
        className="register-dialog relative w-full max-w-[460px] max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Top gradient accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close register form"
          className="absolute right-3 top-3.5 z-10 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={16} />
        </button>

        <div className="px-5 py-4 sm:px-6 sm:py-5">
          {/* Centered Pahal Design + Registration form header */}
          <div className="mb-3.5 border-b border-slate-100 pb-3 text-center">
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
              PAHAL <span className="text-blue-600">DESIGN</span>
            </h2>
            <h1
              id="register-modal-title"
              className="mt-1 text-base font-bold text-slate-900"
            >
              Registration form
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Fill in your details to launch your CBT test session.
            </p>
          </div>

          {registeredInfo ? (
            <div className="space-y-3 py-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <p className="text-sm font-bold text-emerald-950">
                  Registration &amp; Enrollment Successful!
                </p>
                <p className="mt-1">
                  Welcome, <strong>{registeredInfo.student?.name}</strong> (ID:{" "}
                  <strong>{registeredInfo.student?.student_id}</strong>)
                </p>
                <p className="mt-1 text-[11px] text-emerald-800">
                  Course:{" "}
                  <strong>
                    {registeredInfo.admission?.course || registeredInfo.test?.course_name}
                  </strong>
                  {" • "}
                  Batch:{" "}
                  <strong>
                    {registeredInfo.admission?.batch_name ||
                      registeredInfo.test?.batch_name ||
                      "Default 2026"}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => redirectToStudentPortal()}
                className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-xs font-bold tracking-wider text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
              >
                <span>GO TO STUDENT PANEL DASHBOARD</span>
                <ArrowRight size={14} />
              </button>

              {selectedTestId && (
                <button
                  type="button"
                  onClick={() => redirectToStudentPortal(selectedTestId)}
                  className="flex h-9 w-full cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Open Selected Test Directly
                </button>
              )}
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5">
            {errorMsg && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}
            {/* Username & Phone */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-username" className={labelClass}>
                  Username
                </label>
                <input
                  id="reg-username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="10-digit number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className={labelClass}>
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            {/* Select Admin-Uploaded Test */}
            <div>
              <label htmlFor="reg-test" className={labelClass}>
                Select Test
              </label>
              <select
                id="reg-test"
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
                <p className="mt-1 text-[11px] font-medium text-blue-700">
                  Course: <strong>{selectedTestObj.course_name}</strong>
                  {" • "}
                  Batch:{" "}
                  <strong>
                    {selectedTestObj.batch_name || `${selectedTestObj.course_name} 2026`}
                  </strong>
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className={labelClass}>
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className={inputClass}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-1.5">
              <button
                type="submit"
                disabled={submitting}
                className="group flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-xs font-bold tracking-wider text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
              >
                <span>{submitting ? "CREATING ACCOUNT..." : "REGISTER & CONTINUE"}</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>

              <p className="mt-2 text-center text-[11px] font-semibold text-amber-600">
                Auto-enrolls you in the selected test&apos;s course &amp; batch
              </p>
            </div>
          </form>
          )}
        </div>
      </section>
    </div>
  );
}
