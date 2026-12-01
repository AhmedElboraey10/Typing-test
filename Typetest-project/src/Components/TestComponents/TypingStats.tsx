export function TypingStats({ time, wpm, accuracy }: { time: number; wpm: number; accuracy: number }) {
    return (
        <div className="mb-2.5 flex items-baseline gap-7 tabular-nums" id="live-stats" aria-live="off">
            <Stat id="live-time" value={time} label="seconds" />
            <Stat id="live-wpm" value={wpm} label="wpm" />
            <Stat id="live-acc" value={`${accuracy}%`} label="accuracy" />
        </div>
    )
}

function Stat({ id, value, label }: { id: string; value: number | string; label: string }) {
    return (
        <div className="flex flex-col">
            <b className="text-[34px] leading-[1.1] font-bold text-key max-[560px]:text-[26px]" id={id}>{value}</b>
            <small className="text-xs text-mute">{label}</small>
        </div>
    )
}
