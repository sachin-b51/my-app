"use client";

import { forwardRef } from "react";

const HeroTestSeriesIllustration = forwardRef(function HeroTestSeriesIllustration(props, ref) {
  return (
    <div ref={ref} className="hero-asset-stage" {...props}>
      <style jsx>{`
        .hero-asset-stage {
          position: relative;
          width: 100%;
          max-width: 540px;
          margin-inline: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
          user-select: none;
        }
        .hero-asset-aura {
          position: absolute;
          inset: 6% 4%;
          border-radius: 50%;
          background: radial-gradient(
            circle at 50% 50%,
            rgba(59, 130, 246, 0.28),
            rgba(6, 182, 212, 0.16) 45%,
            rgba(139, 92, 246, 0.1) 68%,
            transparent 76%
          );
          filter: blur(22px);
          z-index: 0;
          pointer-events: none;
          animation: heroAuraPulse 5.5s ease-in-out infinite;
        }
        .hero-asset-orbit {
          position: absolute;
          inset: 4% 4%;
          z-index: 1;
          pointer-events: none;
          animation: heroOrbitSpin 38s linear infinite;
        }
        .hero-asset-orbit svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }
        .hero-asset-img-wrap {
          position: relative;
          z-index: 2;
          width: 100%;
          display: flex;
          justify-content: center;
          animation: heroAssetFloat 5s ease-in-out infinite;
        }
        .hero-asset-img {
          width: 100%;
          max-width: 520px;
          max-height: 490px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 22px 34px rgba(15, 23, 42, 0.22));
          transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.45s ease;
        }
        .hero-asset-stage:hover .hero-asset-img {
          transform: scale(1.025);
          filter: drop-shadow(0 28px 42px rgba(37, 99, 235, 0.28));
        }
        .hero-spark {
          position: absolute;
          z-index: 3;
          pointer-events: none;
          animation: heroSparkTwinkle 3s ease-in-out infinite;
        }
        .hero-spark.s1 {
          top: 8%;
          right: 10%;
          width: 18px;
          height: 18px;
          color: #fbbf24;
          animation-delay: -0.4s;
        }
        .hero-spark.s2 {
          top: 22%;
          left: 4%;
          width: 14px;
          height: 14px;
          color: #38bdf8;
          animation-delay: -1.6s;
        }
        .hero-spark.s3 {
          bottom: 12%;
          right: 6%;
          width: 16px;
          height: 16px;
          color: #a78bfa;
          animation-delay: -2.3s;
        }
        .hero-spark.s4 {
          bottom: 24%;
          left: 8%;
          width: 12px;
          height: 12px;
          color: #34d399;
          animation-delay: -1s;
        }
        @keyframes heroAssetFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes heroAuraPulse {
          0%, 100% {
            transform: scale(0.96);
            opacity: 0.78;
          }
          50% {
            transform: scale(1.06);
            opacity: 1;
          }
        }
        @keyframes heroOrbitSpin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes heroSparkTwinkle {
          0%, 100% {
            opacity: 0.95;
            transform: scale(1) rotate(0deg);
          }
          50% {
            opacity: 0.3;
            transform: scale(0.65) rotate(22deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-asset-aura,
          .hero-asset-orbit,
          .hero-asset-img-wrap,
          .hero-spark {
            animation: none !important;
          }
          .hero-asset-stage:hover .hero-asset-img {
            transform: none;
          }
        }
      `}</style>

      <div className="hero-asset-aura" aria-hidden="true" />

      <div className="hero-asset-orbit" aria-hidden="true">
        <svg viewBox="0 0 500 500" fill="none">
          <circle
            cx="250"
            cy="250"
            r="228"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="6 10"
            style={{ color: "var(--bt)" }}
          />
          <circle cx="250" cy="22" r="4.5" fill="#38bdf8" />
          <circle cx="478" cy="250" r="4" fill="#fbbf24" />
          <circle cx="250" cy="478" r="4" fill="#a78bfa" />
        </svg>
      </div>

      {/* Twinkling decorative sparkles */}
      <svg className="hero-spark s1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" />
      </svg>
      <svg className="hero-spark s2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" />
      </svg>
      <svg className="hero-spark s3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" />
      </svg>
      <svg className="hero-spark s4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" />
      </svg>

      <div className="hero-asset-img-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Gemini_Generated_Image_rk3gfhrk3gfhrk3g.png"
          alt="Student practising full-length mock tests with live timer, rank predictor, and All India Rank analytics"
          className="hero-asset-img"
        />
      </div>
    </div>
  );
});

export default HeroTestSeriesIllustration;
