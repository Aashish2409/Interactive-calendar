import { fmtDate, daysBetween, sameDay } from '@/lib/calendar-data';
import { X } from 'lucide-react';

interface RangeStripProps {
  rangeStart: Date | null;
  rangeEnd: Date | null;
  picking: boolean;
  onClear: () => void;
}

const RangeStrip = ({ rangeStart, rangeEnd, picking, onClear }: RangeStripProps) => {
  const hasRange = !!rangeStart;
  const lo = rangeStart && rangeEnd
    ? (rangeStart <= rangeEnd ? rangeStart : rangeEnd)
    : rangeStart;
  const hi = rangeStart && rangeEnd
    ? (rangeStart <= rangeEnd ? rangeEnd : rangeStart)
    : rangeStart;

  return (
    <div className={`px-3.5 py-2 min-h-[44px] flex items-center gap-2 border-b transition-colors ${
      hasRange ? 'bg-cal-accent border-cal-accent' : 'bg-cal-surface border-cal-border'
    }`}>
      <div className="flex-1 min-w-0">
        {!rangeStart && (
          <span className="text-[11px] font-medium text-cal-ink-muted block truncate">
            Click a date to start selecting
          </span>
        )}
        {rangeStart && picking && (
          <>
            <span className="text-[11px] font-medium text-primary-foreground block truncate">
              From {fmtDate(rangeStart)}
            </span>
            <span className="text-[10px] text-white/60 block mt-0.5">
              Now hover or click an end date
            </span>
          </>
        )}
        {rangeStart && !picking && lo && hi && !sameDay(lo, hi) && (
          <>
            <span className="text-[11px] font-medium text-primary-foreground block truncate">
              {fmtDate(lo)} → {fmtDate(hi)}
            </span>
            <span className="text-[10px] text-white/60 block mt-0.5">
              {daysBetween(lo, hi)} day{daysBetween(lo, hi) > 1 ? 's' : ''} selected
            </span>
          </>
        )}
        {rangeStart && !picking && (!rangeEnd || sameDay(rangeStart, rangeEnd)) && (
          <>
            <span className="text-[11px] font-medium text-primary-foreground block truncate">
              {fmtDate(rangeStart)}
            </span>
            <span className="text-[10px] text-white/60 block mt-0.5">
              Single day selected
            </span>
          </>
        )}
      </div>
      {hasRange && (
        <button
          onClick={onClear}
          className="bg-white/20 border border-white/35 text-white w-[26px] h-[26px] rounded flex-shrink-0 flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

export default RangeStrip;
