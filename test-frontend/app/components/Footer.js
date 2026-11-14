
import { Phone, ShieldCheck, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-[#0f172a] text-slate-300 mt-12 sm:mt-16 lg:mt-20">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-30 pt-10 sm:pt-12 lg:pt-14 pb-7">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-8">

          {/* Column 1: Brand */}
          <div>
            <a href="#" className="mb-5 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-white bg-blue-700 text-md font-bold text-white">
                PD
              </div>

              <span className="text-lg font-bold text-white underline decoration-blue-600 decoration-4 underline-offset-4">
                Pahal Design
              </span>
            </a>

            <p className="max-w-[300px] text-[13px] font-semibold leading-[22px] text-slate-400">
              India's leading entrance preparation & mock test
              platform for NIFT, NID, UCEED, CEED, and NATA
              aspirants. Built by educators for future designers.
            </p>
          </div>

          {/* Column 2: Preparation */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-white">
              Preparation
            </h4>

            <ul className="space-y-2 text-[13px] font-medium">
              <li>
                <a href="#mock-tests" className="hover:text-white text-slate-400">
                  Mock Tests Catalog
                </a>
              </li>

              <li>
                <a href="#course-material" className="hover:text-white text-slate-400">
                  Course Material
                </a>
              </li>

              <li>
                <a
                  href="#study-resources"
                  className="hover:text-white text-slate-400"
                >
                  Free Study Resources
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white text-slate-400">
                  About Test Village
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Course Activation */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-white">
              Course Activation
            </h4>

            <p className="text-[13px] leading-[24px] text-slate-400 font-semibold">
              Have you registered? Contact us on WhatsApp <br className="hidden sm:inline" /> directly
              at +91 8750591056 or email us at mail@testvillage.com.
            </p>

            <a
              href="https://wa.me/918750591056"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
            >
              <Phone size={14} />
              Contact +91 8750591056
            </a>
          </div>

          {/* Column 4: Academy Staff */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-white">
              Academy Staff
            </h4>

            <p className="text-[13px] leading-[24px] text-slate-400 font-semibold">
              Log in as a design reviewer or administrator to review
              drawing canvases, post feedback, and manage MCQ
              questionnaires.
            </p>

            <a
              href="#staff-login"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-400 underline hover:text-blue-300"
            >
              <ShieldCheck size={17} />
              Staff / Admin Portal Login
            </a>
          </div>

        </div>

        <div className="mt-10 sm:mt-14 border-t border-slate-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 pt-6 sm:pt-7 text-xs sm:text-sm text-slate-400 md:flex-row md:items-center md:justify-between text-center md:text-left">
          <p>
            © 2026 Test Village. All rights reserved. (mail@testvillage.com)
          </p>

          <p className="flex items-center justify-center md:justify-start gap-1">
            Made with
            <Heart size={15} className="fill-red-500 text-red-500" />
            for Design Students in India
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
