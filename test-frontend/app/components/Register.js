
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

  // Load available tests
  useEffect(() => {
    if (!isOpen) return;

    setRegisteredInfo(null);
    setErrorMsg("");

    const queryPaperId =
      paperId ||
      new URLSearchParams(window.location.search).get("paperId") ||
      "";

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

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onCloseRef.current) {
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedTestObj =
    availableTests.find(
      (t) => String(t.id) === String(selectedTestId)
    ) || null;

  // Register student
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
      setErrorMsg(
        err.message || "Registration failed. Please check your details."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Simple input styles
  const inputClass =
    "w-full h-10 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400";

  const labelClass =
    "block mb-1.5 text-xs font-semibold text-slate-600";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-xl p-3"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      {/* Remove all focus rings and outlines */}
      <style>{`
        .register-dialog input:focus,
        .register-dialog input:focus-visible,
        .register-dialog select:focus,
        .register-dialog select:focus-visible {
          outline: none !important;
          box-shadow: none !important;
          border-color: #cbd5e1 !important;
          --tw-ring-shadow: 0 0 transparent !important;
          --tw-ring-offset-shadow: 0 0 transparent !important;
        }
      `}</style>

      {/* Registration Modal */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-modal-title"
        className="register-dialog relative w-full max-w-[400px] max-h-[90vh] overflow-y-auto rounded-2xl border border-white/70 bg-white/90 p-5 shadow-2xl backdrop-blur-xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
        >
          <X size={17} />
        </button>

        {/* Header */}
        <div className="mb-5 border-b border-slate-200 pb-3 text-center">
          <h2
            id="register-modal-title"
            className="text-lg font-bold text-slate-900"
          >
            Registration <span className="text-blue-600">Form</span>
          </h2>
        </div>

        {/* Success Message */}
        {registeredInfo ? (
          <div className="space-y-3">

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
              <p className="text-sm font-bold">
                Registration & Enrollment Successful!
              </p>

              <p className="mt-2">
                Welcome, <strong>{registeredInfo.student?.name}</strong>
                {" "} (ID:{" "}
                <strong>{registeredInfo.student?.student_id}</strong>)
              </p>

              <p className="mt-2">
                Course:{" "}
                <strong>
                  {registeredInfo.admission?.course ||
                    registeredInfo.test?.course_name}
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
              className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-xs font-bold text-white hover:bg-blue-700"
            >
              GO TO STUDENT PANEL DASHBOARD
              <ArrowRight size={15} />
            </button>

            {selectedTestId && (
              <button
                type="button"
                onClick={() =>
                  redirectToStudentPortal(selectedTestId)
                }
                className="h-9 w-full rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
              >
                Open Selected Test Directly
              </button>
            )}
          </div>
        ) : (

          /* Registration Form */
          <form onSubmit={handleSubmit} className="space-y-3">

            {/* Error */}
            {errorMsg && (
              <div className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                {errorMsg}
              </div>
            )}

            {/* Username */}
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

            {/* Phone */}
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

            {/* Select Test */}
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
                  {loadingTests
                    ? "Loading available tests..."
                    : "Select a test"}
                </option>

                {availableTests.map((t) => (
                  <option key={t.id} value={String(t.id)}>
                    {t.title} — {t.course_name}
                    {t.batch_name ? ` (${t.batch_name})` : ""}
                  </option>
                ))}
              </select>

              {selectedTestObj && (
                <p className="mt-1 text-[11px] text-blue-700">
                  Course: <strong>{selectedTestObj.course_name}</strong>
                  {" • "}
                  Batch:{" "}
                  <strong>
                    {selectedTestObj.batch_name ||
                      `${selectedTestObj.course_name} 2026`}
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
                autoComplete="new-password"
                required
                className={inputClass}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? "CREATING ACCOUNT..." : "REGISTER & CONTINUE"}
              <ArrowRight size={15} />
            </button>

            <p className="text-center text-[11px] font-medium text-amber-600">
              Auto-enrolls you in the selected test's course & batch
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
