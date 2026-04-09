interface LegendProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

const Legend = ({ darkMode, onToggleDark }: LegendProps) => {
  return (
    <div className="flex items-center justify-between flex-wrap gap-2.5 pt-3 border-t border-cal-border mt-auto transition-colors">
      <div className="flex gap-3 flex-wrap items-center">
        <div className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted">
          <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-cal-accent" />
          <span>Today</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted">
          <div className="w-3.5 h-3.5 rounded-full bg-cal-accent" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted">
          <div className="w-3.5 h-3.5 rounded bg-cal-accent-light border border-black/5" />
          <span>Range</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted">
          <div className="w-2 h-2 rounded-full bg-cal-festival" />
          <span>Festival</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted">
          <span className="text-xs font-bold text-cal-weekend leading-none">S</span>
          <span>Sunday</span>
        </div>
      </div>

      <label className="flex items-center gap-1.5 text-[10px] text-cal-ink-muted cursor-pointer select-none">
        <div className="relative">
          <input type="checkbox" className="sr-only peer" checked={darkMode} onChange={onToggleDark} />
          <div className="w-8 h-[18px] bg-cal-border rounded-full peer-checked:bg-cal-accent transition-colors" />
          <div className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-3.5" />
        </div>
        <span>Dark</span>
      </label>
    </div>
  );
};

export default Legend;
