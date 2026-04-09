const SpiralBinding = () => {
  return (
    <div className="bg-cal-surface border-b border-cal-border px-5 py-1.5 transition-colors">
      <div className="flex gap-2.5 justify-center overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="w-[18px] h-[13px] border-2 border-b-0 border-cal-ink-muted rounded-t-[9px] flex-shrink-0 relative"
            style={{
              opacity: 0.35,
              animation: `spiral-in 0.5s ${i * 0.03}s both`,
            }}
          >
            <div className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-cal-ink-muted opacity-50" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpiralBinding;
