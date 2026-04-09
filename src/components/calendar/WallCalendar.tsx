import { useEffect } from 'react';
import { useCalendar } from '@/hooks/use-calendar';
import { MONTHS, fmtDate, daysBetween, sameDay } from '@/lib/calendar-data';
import SpiralBinding from './SpiralBinding';
import HeroPanel from './HeroPanel';
import RangeStrip from './RangeStrip';
import NotesSection from './NotesSection';
import MonthGrid from './MonthGrid';
import Legend from './Legend';
import Particles from './Particles';
import { X } from 'lucide-react';

const WallCalendar = () => {
  const cal = useCalendar();
  const { lo, hi } = cal.getEffectiveRange();

  // Next month
  let nextMonth = cal.month + 1, nextYear = cal.year;
  if (nextMonth > 11) { nextMonth = 0; nextYear++; }

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') cal.gotoMonth(-1);
      if (e.key === 'ArrowRight') cal.gotoMonth(1);
      if (e.key === 'Escape') cal.clearSelection();
      if (e.key === 't' || e.key === 'T') cal.gotoToday();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [cal.gotoMonth, cal.clearSelection, cal.gotoToday]);

  // Cross-month range
  const showCrossBanner = lo && hi && !sameDay(lo, hi) &&
    (lo.getMonth() !== hi.getMonth() || lo.getFullYear() !== hi.getFullYear());

  return (
    <div className="min-h-screen bg-cal-surface flex items-start justify-center px-3 py-7 pb-12 transition-colors relative overflow-hidden">
      <Particles />

      <div
        className="relative z-[1] w-full max-w-[980px] bg-cal-paper rounded overflow-hidden transition-colors"
        style={{
          boxShadow: 'var(--cal-shadow)',
          animation: 'slide-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        }}
      >
        <SpiralBinding />

        <div className="flex max-md:flex-col min-h-[680px] max-md:min-h-0">
          {/* LEFT PANEL */}
          <div className="w-[310px] max-md:w-full flex-shrink-0 border-r max-md:border-r-0 max-md:border-b border-cal-border flex flex-col transition-colors">
            <HeroPanel
              year={cal.year}
              month={cal.month}
              customImg={cal.customImg}
              onPrev={() => cal.gotoMonth(-1)}
              onNext={() => cal.gotoMonth(1)}
              onToday={cal.gotoToday}
              onUpload={cal.setCustomImage}
            />
            <RangeStrip
              rangeStart={cal.rangeStart}
              rangeEnd={cal.rangeEnd}
              picking={cal.picking}
              onClear={cal.clearSelection}
            />
            <NotesSection
              rangeStart={cal.rangeStart}
              month={cal.month}
              year={cal.year}
              currentNote={cal.currentNote}
              onNoteChange={cal.setNote}
            />
          </div>

          {/* RIGHT PANEL */}
          <div className="flex-1 min-w-0 p-4 max-md:p-3 flex flex-col gap-4">
            {/* Cross-month banner */}
            {showCrossBanner && lo && hi && (
              <div className="px-3.5 py-2 bg-cal-accent-light rounded-md border border-black/5 flex items-center justify-between gap-2 text-[11px] text-cal-ink" style={{ animation: 'pop-in 0.25s ease both' }}>
                <span>
                  <strong>Cross-month:</strong> {fmtDate(lo)} → {fmtDate(hi)} · {daysBetween(lo, hi)} days
                </span>
                <button onClick={cal.clearSelection} className="border border-cal-accent text-cal-accent text-[9px] font-semibold tracking-[0.5px] rounded px-2 py-[3px] hover:bg-cal-accent-light transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1">
                  <X className="w-2.5 h-2.5" /> Clear
                </button>
              </div>
            )}

            {/* Primary month */}
            <MonthGrid
              key={`${cal.year}-${cal.month}`}
              year={cal.year}
              month={cal.month}
              today={cal.today}
              rangeStart={cal.rangeStart}
              lo={lo}
              hi={hi}
              picking={cal.picking}
              onDayClick={cal.handleDayClick}
              onDayHover={cal.handleDayHover}
              onMouseLeave={cal.clearHover}
              title={`${MONTHS[cal.month]} ${cal.year}`}
              showHint
            />

            {/* Separator */}
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-px bg-cal-border" />
              <span className="text-[9px] font-bold tracking-[2px] uppercase text-cal-ink-muted whitespace-nowrap">
                Next Month
              </span>
              <div className="flex-1 h-px bg-cal-border" />
            </div>

            {/* Next month */}
            <MonthGrid
              key={`${nextYear}-${nextMonth}`}
              year={nextYear}
              month={nextMonth}
              today={cal.today}
              rangeStart={cal.rangeStart}
              lo={lo}
              hi={hi}
              picking={cal.picking}
              onDayClick={cal.handleDayClick}
              onDayHover={cal.handleDayHover}
              onMouseLeave={cal.clearHover}
              title={`${MONTHS[nextMonth]} ${nextYear}`}
            />

            <Legend darkMode={cal.darkMode} onToggleDark={cal.toggleDark} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WallCalendar;
