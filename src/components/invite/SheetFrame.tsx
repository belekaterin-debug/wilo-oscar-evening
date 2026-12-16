const LETTERS = ["А", "Б", "В", "Г", "Д", "Е"];
const NUMBERS = ["1", "2", "3", "4", "5"];

/** Чертёжная рамка с осями координат по краям экрана. */
export function SheetFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-1.5 z-40 border border-primary/80 font-mono text-[9px] text-foreground/70 sm:inset-3 sm:text-[11px]"
    >
      <div className="absolute inset-x-0 top-0 flex h-4 border-b border-primary/50 sm:h-5">
        <div className="w-4 border-r border-primary/50 sm:w-5" />
        {LETTERS.map((l) => (
          <div
            key={l}
            className="flex flex-1 items-center justify-center border-r border-primary/30 last:border-r-0"
          >
            {l}
          </div>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 flex w-4 flex-col border-r border-primary/50 pt-4 sm:w-5 sm:pt-5">
        {NUMBERS.map((n) => (
          <div
            key={n}
            className="flex flex-1 items-center justify-center border-b border-primary/30 last:border-b-0"
          >
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}
