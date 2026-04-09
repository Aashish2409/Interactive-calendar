import { useState, useEffect } from 'react';
import { MONTHS, getHolidaysForMonth, FEST_COLORS } from '@/lib/calendar-data';

interface NotesSectionProps {
  rangeStart: Date | null;
  month: number;
  year: number;
  currentNote: string;
  onNoteChange: (value: string) => void;
}

const NotesSection = ({ rangeStart, month, year, currentNote, onNoteChange }: NotesSectionProps) => {
  const [showSaved, setShowSaved] = useState(false);
  const holidays = getHolidaysForMonth(month);

  const handleChange = (val: string) => {
    onNoteChange(val);
    setShowSaved(true);
  };

  useEffect(() => {
    if (!showSaved) return;
    const t = setTimeout(() => setShowSaved(false), 1400);
    return () => clearTimeout(t);
  }, [showSaved]);

  const title = rangeStart ? 'Range Notes' : `Notes — ${MONTHS[month]} ${year}`;

  return (
    <div className="flex-1 px-4 py-3.5 flex flex-col gap-2.5 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-[1.8px] uppercase text-cal-ink-muted">
          {title}
        </span>
        {showSaved && (
          <span className="text-[9px] font-semibold tracking-[1px] text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-full" style={{ animation: 'pop-in 0.25s ease both' }}>
            Saved
          </span>
        )}
      </div>

      {/* Ruled notepad */}
      <div className="relative flex-1 min-h-[130px]">
        <div className="absolute inset-0 flex flex-col pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex-1 border-b border-cal-accent-light transition-colors" />
          ))}
        </div>
        <textarea
          className="absolute inset-0 w-full h-full border-none bg-transparent resize-none font-serif text-[13.5px] leading-[1] text-cal-ink p-0.5 outline-none transition-colors"
          style={{ caretColor: 'hsl(var(--cal-accent))' }}
          placeholder="Write your notes here..."
          value={currentNote}
          onChange={(e) => handleChange(e.target.value)}
        />
      </div>

      {/* Holidays */}
      {holidays.length > 0 && (
        <div className="bg-cal-accent-light rounded-md p-2.5 border-l-[3px] border-cal-festival transition-colors" style={{ animation: 'fade-in-up 0.3s ease both' }}>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-[7px] h-[7px] rounded-full bg-cal-festival inline-block" style={{ animation: 'pulse-dot 2s infinite' }} />
            <span className="text-[9px] font-bold tracking-[1.5px] uppercase text-cal-festival">
              Festivals & Holidays
            </span>
          </div>
          <div className="flex flex-col gap-[3px]">
            {holidays.map((h, i) => (
              <div key={i} className="flex gap-[7px] text-[11px] text-cal-ink leading-[1.4]" style={{ animation: `fade-in-up 0.25s ${i * 0.04}s both` }}>
                <span className="font-bold text-cal-accent min-w-[20px]">{h.day}</span>
                <span className="text-cal-ink-muted">{h.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesSection;
