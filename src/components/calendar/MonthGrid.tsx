import { DAYS_FULL, daysInMonth, firstDayOfWeek } from '@/lib/calendar-data';
import DayCell from './DayCell';

interface MonthGridProps {
  year: number;
  month: number;
  today: Date;
  rangeStart: Date | null;
  lo: Date | null;
  hi: Date | null;
  picking: boolean;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date) => void;
  onMouseLeave: () => void;
  title: string;
  showHint?: boolean;
}

const MonthGrid = ({ year, month, today, rangeStart, lo, hi, picking, onDayClick, onDayHover, onMouseLeave, title, showHint }: MonthGridProps) => {
  const total = daysInMonth(year, month);
  const offset = firstDayOfWeek(year, month);
  const prevTotal = daysInMonth(year, month - 1);
  const remaining = (7 - (offset + total) % 7) % 7;

  let ci = 0;

  const prevCells = Array.from({ length: offset }, (_, i) => {
    const day = prevTotal - offset + i + 1;
    return <DayCell key={`p-${i}`} year={year} month={month - 1} day={day} otherMonth cellIndex={ci++} today={today} rangeStart={rangeStart} lo={lo} hi={hi} picking={picking} onClick={onDayClick} onHover={onDayHover} />;
  });

  const currentCells = Array.from({ length: total }, (_, i) => {
    const day = i + 1;
    return <DayCell key={`c-${day}`} year={year} month={month} day={day} otherMonth={false} cellIndex={ci++} today={today} rangeStart={rangeStart} lo={lo} hi={hi} picking={picking} onClick={onDayClick} onHover={onDayHover} />;
  });

  const nextCells = Array.from({ length: remaining }, (_, i) => {
    return <DayCell key={`n-${i}`} year={year} month={month + 1} day={i + 1} otherMonth cellIndex={ci++} today={today} rangeStart={rangeStart} lo={lo} hi={hi} picking={picking} onClick={onDayClick} onHover={onDayHover} />;
  });

  return (
    <div className="flex flex-col gap-2" style={{ animation: 'slide-in-grid 0.28s ease both' }}>
      <div className="flex items-baseline justify-between flex-wrap gap-1">
        <div className="font-serif text-xl max-md:text-[17px] font-semibold text-cal-ink transition-colors">
          {title}
        </div>
        {showHint && (
          <div className="text-[10px] text-cal-ink-muted tracking-[0.2px]">
            Click to start · Click again to end range
          </div>
        )}
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7">
        {DAYS_FULL.map((d, i) => (
          <div key={d} className={`text-center text-[9px] font-bold tracking-[0.08em] py-[3px] uppercase ${i === 6 ? 'text-cal-weekend' : 'text-cal-ink-muted'}`}>
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-px" onMouseLeave={onMouseLeave}>
        {prevCells}
        {currentCells}
        {nextCells}
      </div>
    </div>
  );
};

export default MonthGrid;
