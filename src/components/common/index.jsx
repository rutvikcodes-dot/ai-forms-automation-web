import { getMatchPercent, getMatchTone } from "../../utils/visual-metrics";

export function MatchMeter({ score }) {
  const percent = getMatchPercent(score);
  const tone = getMatchTone(score);

  return (
    <div className="w-24 shrink-0">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className={`text-[11px] font-black ${tone.text}`}>{tone.label}</span>
        <span className="text-xs font-black text-slate-900">{percent}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full bg-gradient-to-r ${tone.bar} transition-all duration-700 ease-out`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
