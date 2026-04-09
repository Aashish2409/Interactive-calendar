import { useRef, useState } from 'react';
import { MONTHS, MONTH_TAGLINES, MONTH_IMAGES } from '@/lib/calendar-data';
import { ChevronLeft, ChevronRight, Upload } from 'lucide-react';

interface HeroPanelProps {
  year: number;
  month: number;
  customImg: string | null;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onUpload: (img: string) => void;
}

const HeroPanel = ({ year, month, customImg, onPrev, onNext, onToday, onUpload }: HeroPanelProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [loaded, setLoaded] = useState(false);
  const imgSrc = customImg || MONTH_IMAGES[month];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) onUpload(ev.target.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="h-[360px] lg:h-[360px] md:h-[280px] sm:h-[240px] relative overflow-hidden bg-cal-surface flex-shrink-0">
      <img
        key={imgSrc}
        src={imgSrc}
        alt={MONTHS[month]}
        className={`w-full h-full object-cover block transition-all duration-500 ${loaded ? 'scale-100 opacity-100' : 'scale-[1.07] opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      {/* Scrim gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 pointer-events-none" />

      {/* Corner decoration */}
      <div
        className="absolute top-0 left-0 w-0 h-0 opacity-85"
        style={{ borderTop: '52px solid hsl(var(--cal-accent))', borderRight: '52px solid transparent' }}
      />

      {/* Month label */}
      <div className="absolute bottom-[50px] left-[18px] right-[80px]" style={{ animation: 'fade-in-up 0.4s ease both' }}>
        <div className="text-[11px] font-medium tracking-[4px] text-white/65 font-sans mb-[3px]">
          {year}
        </div>
        <div className="font-serif text-[40px] max-md:text-[32px] max-sm:text-[26px] font-semibold leading-none -tracking-[0.5px] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
          {MONTHS[month]}
        </div>
        <div className="text-[11px] italic text-white/55 font-serif mt-[5px]">
          {MONTH_TAGLINES[month]}
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-[14px] right-[14px] flex gap-[5px]" style={{ animation: 'fade-in-up 0.4s 0.2s both' }}>
        <button
          onClick={onPrev}
          className="w-[30px] h-[30px] bg-white/15 border border-white/30 text-white rounded-[5px] flex items-center justify-center hover:bg-white/30 active:scale-[0.93] transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={onToday}
          className="h-[30px] px-2.5 bg-white/15 border border-white/30 text-white text-[10px] font-semibold tracking-[0.5px] rounded-[5px] flex items-center justify-center hover:bg-white/30 active:scale-[0.93] transition-all cursor-pointer"
        >
          Today
        </button>
        <button
          onClick={onNext}
          className="w-[30px] h-[30px] bg-white/15 border border-white/30 text-white rounded-[5px] flex items-center justify-center hover:bg-white/30 active:scale-[0.93] transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Upload */}
      <button
        onClick={() => fileRef.current?.click()}
        className="absolute top-[10px] right-[10px] bg-black/50 border border-white/20 text-white text-[10px] font-medium px-2.5 py-1 rounded flex items-center gap-1 hover:bg-black/70 transition-colors cursor-pointer"
      >
        <Upload className="w-3 h-3" /> Photo
      </button>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
};

export default HeroPanel;
