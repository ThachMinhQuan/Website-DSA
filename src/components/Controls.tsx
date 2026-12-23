import { SPEEDS, type Player } from '../engine/usePlayer';

const I = {
  first: 'M6 5h2v14H6zM20 5v14L9 12z',
  prev: 'M18 5v14L7 12z M5 5h2v14H5z',
  play: 'M7 4v16l13-8z',
  pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  next: 'M6 5v14l11-7z M17 5h2v14h-2z',
  last: 'M4 5v14l11-7zM16 5h2v14h-2z',
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="currentColor">
      <path d={d} />
    </svg>
  );
}

function Btn({ label, onClick, d, primary, disabled }: { label: string; onClick(): void; d: string; primary?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 min-w-11 grid place-items-center rounded-md border disabled:opacity-40 ${
        primary ? 'bg-accent text-accent-ink border-accent px-4' : 'bg-paper border-line hover:border-accent'
      }`}
    >
      <Icon d={d} />
    </button>
  );
}

export function Controls({ player, total }: { player: Player; total: number }) {
  const atEnd = player.index >= total - 1;
  return (
    <div className="flex flex-wrap items-center gap-2 mt-3 no-print">
      <div className="flex gap-1.5">
        <Btn label="Về đầu" onClick={player.first} d={I.first} disabled={player.index === 0} />
        <Btn label="Lùi một bước (mũi tên trái)" onClick={player.prev} d={I.prev} disabled={player.index === 0} />
        <Btn label={player.playing ? 'Dừng (phím cách)' : 'Chạy (phím cách)'} onClick={player.toggle} d={player.playing ? I.pause : I.play} primary />
        <Btn label="Tiến một bước (mũi tên phải)" onClick={player.next} d={I.next} disabled={atEnd} />
        <Btn label="Đến cuối" onClick={player.last} d={I.last} disabled={atEnd} />
      </div>
      <label className="flex items-center gap-2 grow min-w-48">
        <span className="sr-only">Bước</span>
        <input
          type="range"
          min={0}
          max={Math.max(0, total - 1)}
          value={player.index}
          onChange={(e) => {
            player.pause();
            player.go(Number(e.target.value));
          }}
          className="grow accent-[var(--c-accent)] h-11"
          aria-valuetext={`Bước ${player.index + 1} trên ${total}`}
        />
        <span className="font-mono text-sm tabular-nums whitespace-nowrap">
          {player.index + 1}/{total}
        </span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        Tốc độ
        <select value={player.speed} onChange={(e) => player.setSpeed(Number(e.target.value))} className="min-h-11 px-2 rounded-md border border-line bg-paper">
          {SPEEDS.map((s) => (
            <option key={s} value={s}>
              {String(s).replace('.', ',')}x
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
