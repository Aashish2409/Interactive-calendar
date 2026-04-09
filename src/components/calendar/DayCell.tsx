import { mkDate, sameDay, getHoliday, FEST_COLORS } from '@/lib/calendar-data';

interface DayCellProps {
  year: number;
  month: number;
  day: number;
  otherMonth: boolean;
  cellIndex: number;
  today: Date;
  rangeStart: Date | null;
  lo: Date | null;
  hi: Date | null;
  picking: boolean;
  onClick: (date: Date) => void;
  onHover: (date: Date) => void;
}

const DayCell = ({ year, month, day, otherMonth, cellIndex, today, rangeStart, lo, hi, picking, onClick, onHover }: DayCellProps) => {
  const date = mkDate(year, month, day);
  const dow = (date.getDay() + 6) % 7; // Mon=0 Sun=6
  const isSunday = dow === 6;
  const isToday = !otherMonth && sameDay(date, today);
  const holiday = !otherMonth ? getHoliday(month, day) : null;

  const isRangeStart = lo && hi && !sameDay(lo, hi) && sameDay(date, lo);
  const isRangeEnd = lo && hi && !sameDay(lo, hi) && sameDay(date, hi);
  const inRange = lo && hi && !sameDay(lo, hi) && date > lo && date < hi;
  const isSingleSel = rangeStart && !picking && sameDay(date, rangeStart) && (!hi || sameDay(lo!, hi!));
  const isSelected = isRangeStart || isRangeEnd || isSingleSel;

  let barClass = 'absolute inset-0 z-0 transition-colors duration-150';
  if (inRange) barClass += ' bg-cal-accent-light';
  if (isRangeStart) barClass += ' bg-cal-accent-light rounded-l-full';
  if (isRangeEnd) barClass += ' bg-cal-accent-light rounded-r-full';

  let numClass = 'relative z-[1] w-8 h-8 max-md:w-7 max-md:h-7 max-sm:w-[25px] max-sm:h-[25px] flex items-center justify-center flex-col rounded-full text-[12.5px] max-md:text-[11.5px] max-sm:text-[10.5px] border-[1.5px] border-transparent transition-all duration-150';

  if (otherMonth) {
    numClass += ' text-cal-ink-muted opacity-40';
  } else if (isSelected) {
    numClass += ' bg-cal-accent text-white font-bold border-transparent scale-[1.08] shadow-[0_3px_10px_rgba(0,0,0,0.18)]';
  } else if (isToday) {
    numClass += ' border-cal-accent text-cal-accent font-semibold';
  } else if (isSunday) {
    numClass += ' text-cal-weekend';
  } else {
    numClass += ' text-cal-ink';
  }

  return (
    <div
      className={`relative flex items-center justify-center py-[1.5px] select-none ${otherMonth ? 'cursor-default' : 'cursor-pointer group'}`}
      style={{ animation: `cell-appear 0.25s ${cellIndex * 0.012}s both` }}
      onClick={() => !otherMonth && onClick(date)}
      onMouseEnter={() => !otherMonth && onHover(date)}
      title={holiday?.name}
    >
      <div className={barClass} />
      <div className={`${numClass} ${!otherMonth && !isSelected ? 'group-hover:scale-[1.13] group-hover:bg-cal-accent-light' : ''}`}>
        {day}
        {holiday && (
          <div
            className={`w-1 h-1 rounded-full mt-[1px] ${isSelected ? 'bg-white/85' : ''}`}
            style={{ background: isSelected ? undefined : FEST_COLORS[holiday.type] }}
          />
        )}
      </div>
    </div>
  );
};

export default DayCell;
