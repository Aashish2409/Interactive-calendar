import { useState, useCallback, useEffect } from 'react';
import { sameDay, noteKey } from '@/lib/calendar-data';

interface CalendarState {
  year: number;
  month: number;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  picking: boolean;
  hoverDate: Date | null;
  darkMode: boolean;
  customImg: string | null;
  notes: Record<string, string>;
}

const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);

function loadNotes(): Record<string, string> {
  try {
    const saved = localStorage.getItem('wallcal_notes_v4');
    if (saved) return JSON.parse(saved);
  } catch {}
  return {};
}

function loadDarkMode(): boolean {
  try {
    return localStorage.getItem('wallcal_dark') === '1';
  } catch { return false; }
}

export function useCalendar() {
  const [state, setState] = useState<CalendarState>(() => ({
    year: TODAY.getFullYear(),
    month: TODAY.getMonth(),
    rangeStart: null,
    rangeEnd: null,
    picking: false,
    hoverDate: null,
    darkMode: loadDarkMode(),
    customImg: null,
    notes: loadNotes(),
  }));

  // Persist dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
    try { localStorage.setItem('wallcal_dark', state.darkMode ? '1' : '0'); } catch {}
  }, [state.darkMode]);

  // Persist notes
  useEffect(() => {
    try { localStorage.setItem('wallcal_notes_v4', JSON.stringify(state.notes)); } catch {}
  }, [state.notes]);

  const getEffectiveRange = useCallback(() => {
    const { rangeStart, rangeEnd, hoverDate, picking } = state;
    const effEnd = (picking && hoverDate) ? hoverDate : rangeEnd;
    if (!rangeStart) return { lo: null, hi: null };
    const lo = rangeStart <= (effEnd || rangeStart) ? rangeStart : effEnd;
    const hi = rangeStart <= (effEnd || rangeStart) ? (effEnd || rangeStart) : rangeStart;
    return { lo, hi };
  }, [state.rangeStart, state.rangeEnd, state.hoverDate, state.picking]);

  const handleDayClick = useCallback((date: Date) => {
    setState(prev => {
      if (!prev.picking || !prev.rangeStart) {
        return { ...prev, rangeStart: date, rangeEnd: null, picking: true, hoverDate: null };
      } else {
        return { ...prev, rangeEnd: date, picking: false, hoverDate: null };
      }
    });
  }, []);

  const handleDayHover = useCallback((date: Date) => {
    setState(prev => {
      if (!prev.picking) return prev;
      return { ...prev, hoverDate: date };
    });
  }, []);

  const clearHover = useCallback(() => {
    setState(prev => prev.picking ? { ...prev, hoverDate: null } : prev);
  }, []);

  const clearSelection = useCallback(() => {
    setState(prev => ({ ...prev, rangeStart: null, rangeEnd: null, picking: false, hoverDate: null }));
  }, []);

  const gotoMonth = useCallback((delta: number) => {
    setState(prev => {
      let nm = prev.month + delta, ny = prev.year;
      if (nm < 0) { nm += 12; ny--; }
      if (nm > 11) { nm -= 12; ny++; }
      return { ...prev, year: ny, month: nm };
    });
  }, []);

  const gotoToday = useCallback(() => {
    setState(prev => ({ ...prev, year: TODAY.getFullYear(), month: TODAY.getMonth() }));
  }, []);

  const toggleDark = useCallback(() => {
    setState(prev => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const setCustomImage = useCallback((img: string | null) => {
    setState(prev => ({ ...prev, customImg: img }));
  }, []);

  const currentNoteKey = noteKey(state.rangeStart, state.rangeEnd, state.year, state.month);
  const currentNote = state.notes[currentNoteKey] || '';

  const setNote = useCallback((value: string) => {
    setState(prev => {
      const key = noteKey(prev.rangeStart, prev.rangeEnd, prev.year, prev.month);
      return { ...prev, notes: { ...prev.notes, [key]: value } };
    });
  }, []);

  return {
    ...state,
    today: TODAY,
    getEffectiveRange,
    handleDayClick,
    handleDayHover,
    clearHover,
    clearSelection,
    gotoMonth,
    gotoToday,
    toggleDark,
    setCustomImage,
    currentNote,
    setNote,
  };
}
