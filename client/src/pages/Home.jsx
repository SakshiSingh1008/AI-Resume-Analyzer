import { useState } from "react";

import ResumeUpload from "../components/ResumeUpload";
import JobDescription from "../components/JobDescription";
import AnalyzeButton from "../components/AnalyzeButton";
import { Link } from "react-router-dom";
import SkillGapCard from "../components/SkillGapCard";
import VerdictCard from "../components/VerdictCard";
import ScoreCard from "../components/ScoreCard";
import DownloadReport from "../components/DownloadReport";
import Loading from "../components/Loading";
import RoadmapCard from "../components/RoadmapCard";
import InterviewQuestionsCard from "../components/InterviewQuestionsCard";
import CoverLetterCard from "../components/CoverLetterCard";
function MotionStyles() {
  return (
    <style>{`
      @keyframes sl-fade-up {
        from { opacity: 0; transform: translateY(10px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes sl-pop {
        0%   { opacity: 0; transform: scale(0.85); }
        70%  { opacity: 1; transform: scale(1.05); }
        100% { opacity: 1; transform: scale(1); }
      }
      @keyframes sl-pulse-ring {
        0%   { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.35); }
        100% { box-shadow: 0 0 0 8px rgba(99, 102, 241, 0); }
      }
      @keyframes sl-float {
        0%, 100% { transform: translateY(0); }
        50%      { transform: translateY(-6px); }
      }
      @keyframes sl-shimmer {
        0%   { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
      .sl-animate-fade-up {
        animation: sl-fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .sl-animate-pop {
        animation: sl-pop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .sl-animate-float {
        animation: sl-float 3s ease-in-out infinite;
      }
      .sl-animate-pulse-ring {
        animation: sl-pulse-ring 1.8s ease-out infinite;
      }
      .sl-logo-shimmer {
        background: linear-gradient(110deg, #6366f1 30%, #a78bfa 45%, #6366f1 60%);
        background-size: 200% 100%;
        animation: sl-shimmer 3s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .sl-animate-fade-up,
        .sl-animate-pop,
        .sl-animate-float,
        .sl-animate-pulse-ring,
        .sl-logo-shimmer {
          animation: none !important;
        }
      }
    `}</style>
  );
}

function Section({
  title,
  icon,
  accent,
  className = "",
  delayMs = 0,
  children,
}) {
  return (
    <div
      style={{ animationDelay: `${delayMs}ms` }}
      className={`
      sl-animate-fade-up
      w-full
      min-w-0
      flex
      flex-col
      bg-white
      rounded-xl
      border
      border-slate-200
      shadow-sm
      transition-all
      duration-300
      ease-out
      hover:shadow-md
      hover:border-slate-300
      hover:-translate-y-0.5
      ${className}
      `}
    >
      <div
        className="
        shrink-0
        flex
        items-center
        gap-3
        px-5
        py-3.5
        border-b
        border-slate-100
        "
      >
        <span
          className={`
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-lg
          text-sm
          font-bold
          transition-transform
          duration-300
          ${accent}
          `}
        >
          {icon}
        </span>

        <span
          className="
          text-sm
          font-bold
          uppercase
          tracking-wide
          text-slate-700
          "
        >
          {title}
        </span>
      </div>

      <div className="p-5">{children}</div>
    </div>
  );
}

function Home() {
  const [resume, setResume] = useState(null);

  const [jobDescription, setJobDescription] = useState("");

  const [analysis, setAnalysis] = useState(null);

  const [loading, setLoading] = useState(false);

  return (
    <div
      className="
      h-screen
      w-full
      overflow-hidden
      bg-slate-50
      flex
      flex-col
      "
    >
      <MotionStyles />

      {/* HEADER */}

      <header
        className="
        shrink-0
        flex
        items-center
        justify-between
        px-6
        h-16
        bg-white
        border-b
        border-slate-200
        "
      >
        <div
          className="
          flex
          items-center
          gap-3
          "
        >
          <div
            className="
            sl-logo-shimmer
            h-9
            w-9
            flex
            items-center
            justify-center
            rounded-lg
            text-white
            font-bold
            text-sm
            shadow-sm
            shadow-indigo-200
            "
          >
            SL
          </div>

          <div>
            <h1
              className="
              text-base
              font-bold
              text-slate-900
              leading-tight
              "
            >
              SkillLens AI
            </h1>

            <p
              className="
              text-xs
              text-slate-400
              "
            >
              Resume &amp; Skill Gap Analysis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/resume-tailor"
            className="
      px-4
      py-2
      rounded-lg
      bg-indigo-600
      text-white
      font-semibold
      hover:bg-indigo-700
      transition
    "
          >
            ✨ Resume Tailor
          </Link>

          {analysis && (
            <div
              className="
      sl-animate-pop
      text-sm
      text-slate-500
      flex
      items-center
    "
            >
              Match
              <span
                className="
        sl-animate-pulse-ring
        ml-2
        px-3
        py-1
        rounded-full
        bg-indigo-50
        text-indigo-600
        font-bold
      "
              >
                {analysis.matchPercentage}%
              </span>
            </div>
          )}
        </div>
      </header>

      {/* MAIN BODY */}

      <div
        className="
        flex-1
        min-h-0
        grid
        grid-cols-[300px_minmax(0,1fr)]
        gap-5
        p-5
        overflow-hidden
        "
      >
        {/* LEFT PANEL */}

        {/* LEFT PANEL */}

        <div
          className="
          bg-white
          rounded-xl
          border
          border-slate-200
          p-4
          transition-shadow
          duration-300
          hover:shadow-sm
          "
        >
          <p
            className="
            text-xs
            font-bold
            uppercase
            text-slate-400
            mb-4
            "
          >
            Inputs
          </p>

          <div className="space-y-10">
            <ResumeUpload resume={resume} setResume={setResume} />

            <JobDescription
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
            />
          </div>

          <div
            className="
            mt-5
            pt-5
            border-t
            border-slate-100
            "
          >
            <AnalyzeButton
              resume={resume}
              jobDescription={jobDescription}
              setAnalysis={setAnalysis}
              setLoading={setLoading}
            />
          </div>
        </div>
        {/* RIGHT SIDE — this column scrolls as a whole; individual cards don't */}

        <div
          className="
          min-h-0
          flex
          flex-col
          overflow-y-auto
          overflow-x-hidden
          pr-1
          "
        >
          {loading && (
            <div
              className="
                sl-animate-fade-up
                flex-1
                min-h-[400px]
                flex
                items-center
                justify-center
                bg-white
                rounded-xl
                border
                border-slate-200
                "
            >
              <Loading />
            </div>
          )}

          {!loading && !analysis && (
            <div
              className="
                sl-animate-fade-up
                flex-1
                min-h-[400px]
                flex
                flex-col
                items-center
                justify-center
                bg-white
                rounded-xl
                border
                border-dashed
                border-slate-300
                transition-colors
                duration-300
                "
            >
              <div
                className="
                  sl-animate-float
                  h-12
                  w-12
                  rounded-full
                  bg-indigo-50
                  text-indigo-500
                  flex
                  items-center
                  justify-center
                  font-bold
                  text-lg
                  mb-4
                  "
              >
                ?
              </div>

              <p className="font-semibold text-slate-600">
                Upload resume to start analysis
              </p>

              <p className="text-sm text-slate-400 mt-1">
                AI skill analysis will appear here
              </p>
            </div>
          )}

          {!loading && analysis && (
            <div
              className="
                flex
                flex-col
                gap-5
                pb-2
                "
            >
              {/* ROW 1 */}

              <div className="grid grid-cols-2 gap-5">
                <Section
                  title="ATS Score"
                  icon="◎"
                  accent="bg-indigo-50 text-indigo-600"
                  delayMs={0}
                >
                  <ScoreCard percentage={analysis.matchPercentage} />
                </Section>

                <Section
                  title="Verdict"
                  icon="✓"
                  accent="bg-green-50 text-green-600"
                  delayMs={60}
                >
                  <VerdictCard analysis={analysis} />
                </Section>
              </div>

              {/* ROW 2 */}

              <div className="grid grid-cols-2 gap-5">
                <Section
                  title="Skill Gap"
                  icon="◆"
                  accent="bg-yellow-50 text-yellow-600"
                  delayMs={120}
                >
                  <SkillGapCard analysis={analysis} />
                </Section>

                <Section
                  title="Growth Roadmap"
                  icon="↗"
                  accent="bg-purple-50 text-purple-600"
                  delayMs={180}
                >
                  <RoadmapCard analysis={analysis} />
                </Section>
              </div>

              {/* ROW 3 — Interview Questions, full width, alone */}

              <div className="grid grid-cols-1 gap-5">
                <Section
                  title="Interview Questions"
                  icon="?"
                  accent="bg-blue-50 text-blue-600"
                  delayMs={240}
                >
                  <InterviewQuestionsCard analysis={analysis} />
                </Section>
              </div>
              <Section
                title="AI Cover Letter"
                icon="✉"
                accent="bg-pink-50 text-pink-600"
                scrollable
              >
                <CoverLetterCard
                  analysis={analysis}
                  jobDescription={jobDescription}
                />
              </Section>
              {/* ROW 4 — Report, full width, always last */}

              <div className="grid grid-cols-1 gap-5">
                <Section
                  title="Report"
                  icon="↓"
                  accent="bg-slate-100 text-slate-600"
                  delayMs={300}
                  className="min-h-[140px]"
                >
                  <div className="flex items-center justify-center py-3">
                    <DownloadReport analysis={analysis} />
                  </div>
                </Section>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
