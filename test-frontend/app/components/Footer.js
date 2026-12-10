"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Heart, Mail, ShieldCheck } from "lucide-react";
import { getStudentPortalBase } from "../../lib/lmsApi";

const PAGE_SUMMARY = {
  "/": "Free online CBT & creative mock tests for NIFT, NID, UCEED, CEED, and NATA.",
  "/mock-test": "Browse free published mock tests by target exam and batch.",
  "/resgister": "Register once to unlock free mock tests and your Pahal Design Student Panel.",
  "/LoginPage": "Sign in once for seamless access to the Test Series Website and Student Panel.",
  "/about": "About Pahal Design’s entrance preparation and online test platform.",
  "/contact": "Get support for Pahal Design mock tests and student portal access.",
};

function Footer() {
  const pathname = usePathname() || "/";
  const studentPortalBase = getStudentPortalBase();
  const isProd =
    typeof window !== "undefined" && window.location.hostname.endsWith("pahaldesign.com");
  const adminPortalUrl = isProd ? "https://lms.pahaldesign.com" : "http://localhost:5173";

  const currentSummary =
    PAGE_SUMMARY[pathname] ||
    "India’s leading entrance preparation & mock test platform for NIFT, NID, UCEED, CEED, and NATA aspirants.";

  return (
    <footer
      id="contact"
      className="pd-footer w-full bg-[#0b1530] text-slate-300 border-t border-slate-800/80 mt-16 sm:mt-20"
    >
      <div className="pd-wrap mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24 pt-12 sm:pt-16 pb-8">
        <div className="pd-fg grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-8">
          {/* Column 1: Brand & Page Context */}
          <div>
            <Link href="/" className="pd-brand mb-5 inline-flex items-center gap-3 no-underline">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-white bg-blue-600 text-sm font-bold text-white shadow-sm">
                PD
              </span>
              <span className="text-lg font-bold text-white underline decoration-blue-500 decoration-4 underline-offset-4">
                Pahal Design
              </span>
            </Link>

            <p className="pd-fabout max-w-[320px] text-[13px] font-medium leading-[22px] text-slate-400">
              {currentSummary}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Test Series
            </h4>
            <ul className="space-y-2.5 text-[13px] font-medium text-slate-400">
              <li>
                <Link
                  href="/#exams"
                  className={`pd-fl transition-colors hover:text-white ${pathname === "/" ? "text-blue-400" : ""}`}
                >
                  Choose Your Exam
                </Link>
              </li>
              <li>
                <Link
                  href="/mock-test"
                  className={`pd-fl transition-colors hover:text-white ${pathname === "/mock-test" ? "text-blue-400" : ""}`}
                >
                  Free Mock Tests Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/resgister"
                  className={`pd-fl transition-colors hover:text-white ${pathname === "/resgister" ? "text-blue-400" : ""}`}
                >
                  Student Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="pd-fl transition-colors hover:text-white"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Student Panel */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Student Panel
            </h4>
            <p className="text-[13px] font-medium leading-[22px] text-slate-400">
              Already registered? Attempt your selected tests, track scores, and view faculty evaluations directly on the Pahal Design Student Panel.
            </p>

            <a
              href={`${studentPortalBase}/dashboard`}
              className="pd-wa mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              <ExternalLink size={14} />
              Go to Student Panel
            </a>
          </div>

          {/* Column 4: Support & Admin */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Support &amp; Staff
            </h4>
            <p className="text-[13px] font-medium leading-[22px] text-slate-400">
              Need help with your test registration or account? Reach out to Pahal Design support or access the LMS Admin portal.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="mailto:info@pahaldesign.com"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
              >
                <Mail size={14} />
                info@pahaldesign.com
              </a>
              <a
                href={adminPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="pd-staff inline-flex items-center gap-2 text-xs font-bold text-blue-400 underline decoration-blue-400/50 underline-offset-2 transition-colors hover:text-blue-300 hover:decoration-blue-300"
              >
                <ShieldCheck size={16} />
                LMS Admin Portal
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800/80" />

        {/* Bottom Footer */}
        <div className="pd-copy flex flex-col gap-4 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between text-center md:text-left">
          <span>© {new Date().getFullYear()} Pahal Design. All rights reserved.</span>

          <span className="pd-made inline-flex items-center justify-center gap-1.5">
            Made with
            <Heart size={14} className="pd-heart fill-red-500 text-red-500 inline" aria-label="love" />
            for Design Students in India
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
