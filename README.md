# 📅 Interactive Wall Calendar

A beautiful, fully interactive wall calendar web app built with React, TypeScript, and Tailwind CSS. Designed to look and feel like a real physical wall calendar — with a spiral binding, monthly hero images, date range selection, notes, Indian holidays, and dark mode.

---


## ✨ Features

- **Two-month view** — Current month and the next month displayed side by side
- **Date range selection** — Click a start date, hover to preview, click an end date to select a range across months
- **Cross-month range banner** — Shows the total number of days when a range spans two months
- **Notes** — Write and save notes per month or per selected date range (persisted in localStorage)
- **Indian holidays** — National holidays, festivals, and regional holidays pre-loaded and colour-coded
- **Custom hero image** — Upload your own photo to replace the monthly hero image
- **Dark mode** — Toggle between light and dark themes (preference saved)
- **Keyboard navigation** — `←` / `→` to change months, `T` to jump to today, `Esc` to clear selection
- **Animated particles** background for a polished feel
- **Spiral binding** design at the top, just like a real wall calendar
- **Fully responsive** — Works on desktop and mobile

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite](https://vitejs.dev) | Dev server & bundler |
| [Tailwind CSS](https://tailwindcss.com) | Styling |
| [shadcn/ui](https://ui.shadcn.com) | UI component primitives |
| [Radix UI](https://www.radix-ui.com) | Accessible headless components |
| [Lucide React](https://lucide.dev) | Icons |
| [React Router](https://reactrouter.com) | Routing |
| [TanStack Query](https://tanstack.com/query) | Data fetching |

---

## 📁 Project Structure

```
wall-calendar/
├── public/                    # Static assets
├── src/
│   ├── components/
│   │   ├── calendar/          # Core calendar components
│   │   │   ├── WallCalendar.tsx    # Main calendar layout
│   │   │   ├── HeroPanel.tsx       # Left panel with image & nav
│   │   │   ├── MonthGrid.tsx       # Month grid with day cells
│   │   │   ├── DayCell.tsx         # Individual day tile
│   │   │   ├── RangeStrip.tsx      # Selected range display
│   │   │   ├── NotesSection.tsx    # Notes textarea
│   │   │   ├── Legend.tsx          # Holiday legend & dark toggle
│   │   │   ├── SpiralBinding.tsx   # Decorative spiral top
│   │   │   └── Particles.tsx       # Background animation
│   │   └── ui/                # shadcn/ui components
│   ├── hooks/
│   │   └── use-calendar.ts    # All calendar state & logic
│   ├── lib/
│   │   └── calendar-data.ts   # Holidays, months, utility fns
│   ├── pages/
│   │   └── Index.tsx          # App entry page
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `←` | Go to previous month |
| `→` | Go to next month |
| `T` | Jump to today |
| `Esc` | Clear date selection |

---

## 🗓 Indian Holidays Included

The calendar comes pre-loaded with major Indian holidays colour-coded by type:

- 🔴 **National** — Republic Day, Independence Day, Gandhi Jayanti, etc.
- 🟠 **Festival** — Holi, Diwali, Eid, Christmas, Dussehra, etc.
- 🟣 **Regional** — Maharashtra Day and others

---

## 🌙 Dark Mode

Click the moon/sun icon in the bottom-right of the calendar to toggle dark mode. Your preference is saved automatically.

---

## 📝 Notes

Notes are saved in your browser's `localStorage` — no backend needed. Notes are scoped either to a selected date range or to the current month.
// test change
