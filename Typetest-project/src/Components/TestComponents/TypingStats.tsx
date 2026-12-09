export function TypingStats({ time, wpm, accuracy }: { time: number; wpm: number; accuracy: number }) {
    return (
        <div className="flex flex-col gap-3" id="live-stats" aria-live="off">
            <Stat id="live-wpm" value={wpm} label="wpm" tone="key" />
            <Stat id="live-acc" value={`${accuracy}%`} label="accuracy" tone="ink" />
            <Stat id="live-time" value={time} label="seconds" tone="mute" />
        </div>
    )
}

function Stat({ id, value, label, tone }: { id: string; value: number | string; label: string; tone: 'key' | 'ink' | 'mute' }) {
    const tones = {
        key: 'text-key',
        ink: 'text-ink',
        mute: 'text-mute'
    } as const

    return (
        <div className="flex flex-col gap-1 border-b border-dashed border-line pb-3 last:border-b-0 last:pb-0">
            <b className={`font-display text-[36px] leading-[0.9] tracking-[-0.02em] tabular-nums max-[1279px]:text-[28px] ${tones[tone]}`} id={id}>
                {value}
            </b>
            <small className="rail-label">{label}</small>
        </div>
    )
}
