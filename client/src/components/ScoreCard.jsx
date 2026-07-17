import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ScoreCard({ percentage }) {
  let color = "#ef4444";
  let label = "Needs work";
  if (percentage >= 80) {
    color = "#22c55e";
    label = "Excellent fit";
  } else if (percentage >= 50) {
    color = "#f59e0b";
    label = "Good fit";
  }

  return (
    <div className="flex items-center gap-3 h-full min-w-0">
      <div className="w-14 h-14 shrink-0">
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          styles={buildStyles({
            pathColor: color,
            textColor: color,
            trailColor: "#e5e7eb",
            textSize: "26px",
          })}
        />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          ATS Match
        </p>
        <p className="text-sm font-bold truncate" style={{ color }}>
          {label}
        </p>
      </div>
    </div>
  );
}

export default ScoreCard;
