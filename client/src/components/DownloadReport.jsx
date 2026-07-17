import jsPDF from "jspdf";

function ButtonStyles() {
  return (
    <style>{`
      @keyframes dr-shine {
        0%   { transform: translateX(-120%) skewX(-15deg); }
        100% { transform: translateX(220%) skewX(-15deg); }
      }
      .dr-btn:hover .dr-shine {
        animation: dr-shine 1.1s ease;
      }
      @media (prefers-reduced-motion: reduce) {
        .dr-btn:hover .dr-shine { animation: none; }
      }
    `}</style>
  );
}

function DownloadReport({ analysis }) {
  const downloadPDF = () => {
    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.text("SkillLens AI Report", 20, y);

    y += 15;

    doc.setFontSize(13);

    doc.text(`ATS Match Score: ${analysis.matchPercentage}%`, 20, y);

    y += 10;

    doc.text(`Verdict: ${analysis.verdict}`, 20, y);

    y += 15;

    doc.setFontSize(14);

    doc.text("Matched Skills", 20, y);

    y += 8;

    doc.setFontSize(11);

    analysis.matchedSkills?.forEach((skill) => {
      doc.text(`• ${skill}`, 25, y);

      y += 7;

      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    y += 5;

    doc.setFontSize(14);

    doc.text("Missing Skills", 20, y);

    y += 8;

    doc.setFontSize(11);

    analysis.missingSkills?.forEach((skill) => {
      doc.text(`• ${skill}`, 25, y);

      y += 7;

      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    y += 5;

    doc.setFontSize(14);

    doc.text("Recruiter Feedback", 20, y);

    y += 8;

    doc.setFontSize(11);

    analysis.reasons?.forEach((reason) => {
      const lines = doc.splitTextToSize(`• ${reason}`, 160);

      doc.text(lines, 25, y);

      y += lines.length * 6;

      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    if (analysis.roadmap) {
      y += 8;

      doc.setFontSize(14);

      doc.text("Skill Improvement Roadmap", 20, y);

      y += 8;

      doc.setFontSize(11);

      analysis.roadmap.forEach((item) => {
        doc.text(`• ${item}`, 25, y);

        y += 7;
      });
    }

    doc.save("SkillLens_AI_Report.pdf");
  };

  return (
    <>
      <ButtonStyles />

      <button
        onClick={downloadPDF}
        className="
        dr-btn
        group
        relative
        w-full
        inline-flex
        items-center
        justify-center
        gap-2.5
        overflow-hidden
        rounded-xl
        py-2.5
        px-5
        bg-gradient-to-r
        from-indigo-600
        via-indigo-500
        to-violet-600
        text-white
        shadow-md
        shadow-indigo-200
        ring-1
        ring-indigo-500/20
        transition-all
        duration-300
        ease-out
        hover:shadow-lg
        hover:shadow-indigo-300
        hover:-translate-y-0.5
        active:translate-y-0
        active:scale-[0.98]
        "
      >
        <span
          className="
          dr-shine
          pointer-events-none
          absolute
          inset-y-0
          left-0
          w-1/4
          bg-white/25
          "
        />

        <span
          className="
          relative
          flex
          h-6
          w-6
          shrink-0
          items-center
          justify-center
          rounded-md
          bg-white/15
          transition-transform
          duration-300
          group-hover:translate-y-0.5
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 21h14" />
          </svg>
        </span>

        <span className="relative text-sm font-semibold tracking-wide">
          Download PDF Report
        </span>
      </button>
    </>
  );
}

export default DownloadReport;
