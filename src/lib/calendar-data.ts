export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export const MONTH_TAGLINES = [
  "The year begins anew","Love is in the air","Colours of spring",
  "New leaves, new hopes","The earth blooms","Warmth of summer",
  "Monsoon arrives","Harvest of clouds","Festive skies beckon",
  "Golden autumn light","The lamps are lit","End of a journey"
];

export const DAYS_FULL = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export const MONTH_IMAGES = [
  "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800&q=80",
  "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
  "https://images.unsplash.com/photo-1490750967868-88df5691cc0e?w=800&q=80",
  "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80",
  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
  "https://images.unsplash.com/photo-1476611317561-60117649dd94?w=800&q=80",
  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
  "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80",
  "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800&q=80",
];

export type HolidayType = "national" | "festival" | "regional";

export interface Holiday {
  name: string;
  type: HolidayType;
}

export const INDIAN_HOLIDAYS: Record<string, Holiday> = {
  "0-1":  { name: "New Year's Day",       type: "national"  },
  "0-14": { name: "Makar Sankranti",      type: "festival"  },
  "0-26": { name: "Republic Day",         type: "national"  },
  "1-19": { name: "Maha Shivratri",       type: "festival"  },
  "2-17": { name: "Holi",                 type: "festival"  },
  "2-25": { name: "Ugadi / Gudi Padwa",   type: "festival"  },
  "3-14": { name: "Dr. Ambedkar Jayanti", type: "national"  },
  "3-18": { name: "Good Friday",          type: "national"  },
  "4-1":  { name: "Maharashtra Day",      type: "regional"  },
  "4-12": { name: "Buddha Purnima",       type: "festival"  },
  "5-15": { name: "Eid ul-Adha",          type: "festival"  },
  "6-17": { name: "Muharram",             type: "festival"  },
  "7-15": { name: "Independence Day",     type: "national"  },
  "7-16": { name: "Janmashtami",          type: "festival"  },
  "8-5":  { name: "Ganesh Chaturthi",     type: "festival"  },
  "9-2":  { name: "Gandhi Jayanti",       type: "national"  },
  "9-12": { name: "Dussehra",             type: "festival"  },
  "9-20": { name: "Milad-un-Nabi",        type: "festival"  },
  "10-1": { name: "Diwali",               type: "festival"  },
  "10-2": { name: "Govardhan Puja",       type: "festival"  },
  "10-3": { name: "Bhai Dooj",            type: "festival"  },
  "10-15":{ name: "Guru Nanak Jayanti",   type: "festival"  },
  "11-25":{ name: "Christmas",            type: "national"  },
  "11-31":{ name: "New Year's Eve",       type: "festival"  },
};

export const FEST_COLORS: Record<HolidayType, string> = {
  national: "hsl(0, 65%, 48%)",
  festival: "hsl(30, 80%, 52%)",
  regional: "hsl(275, 50%, 45%)",
};

export function daysInMonth(y: number, m: number): number {
  return new Date(y, m + 1, 0).getDate();
}

export function firstDayOfWeek(y: number, m: number): number {
  const d = new Date(y, m, 1).getDay();
  return d === 0 ? 6 : d - 1; // Mon=0 … Sun=6
}

export function mkDate(y: number, m: number, d: number): Date {
  const dt = new Date(y, m, d);
  dt.setHours(0, 0, 0, 0);
  return dt;
}

export function sameDay(a: Date | null, b: Date | null): boolean {
  return !!a && !!b && a.getTime() === b.getTime();
}

export function fmtDate(d: Date | null): string {
  if (!d) return '';
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round(Math.abs(b.getTime() - a.getTime()) / 86400000) + 1;
}

export function getHoliday(month: number, day: number): Holiday | null {
  return INDIAN_HOLIDAYS[`${month}-${day}`] || null;
}

export function getHolidaysForMonth(month: number) {
  return Object.entries(INDIAN_HOLIDAYS)
    .filter(([k]) => parseInt(k.split('-')[0]) === month)
    .map(([k, v]) => ({ day: parseInt(k.split('-')[1]), ...v }))
    .sort((a, b) => a.day - b.day);
}

export function noteKey(rangeStart: Date | null, rangeEnd: Date | null, year: number, month: number): string {
  if (rangeStart) {
    const end = rangeEnd || rangeStart;
    const lo = rangeStart <= end ? rangeStart : end;
    const hi = rangeStart <= end ? end : rangeStart;
    return `${lo.toISOString().slice(0, 10)}__${hi.toISOString().slice(0, 10)}`;
  }
  return `${year}-${month}`;
}
