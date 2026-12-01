import type { Attempt } from '../../utils/attempts'

export function HistoryStats({ attempts }: { attempts: Attempt[] }) {
    const best = attempts.length ? Math.max(...attempts.map(attempt => attempt.wpm)) : 0
    const average = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.wpm, 0) / attempts.length) : 0
    const accuracy = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.accuracy, 0) / attempts.length) : 0

    return (
        <section className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3" aria-label="Typing history summary">
            <Stat label="Best WPM" value={best} id="h-best" />
            <Stat label="Average WPM" value={average} id="h-avg" />
            <Stat label="Avg accuracy" value={`${accuracy}%`} id="h-acc" />
            <Stat label="Tests taken" value={attempts.length} id="h-count" />
        </section>
    )
}

function Stat({ label, value, id }: { label: string; value: number | string; id: string }) {
    return (
        <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
            <small className="text-mute">{label}</small>
            <b className="block text-2xl tabular-nums" id={id}>{value}</b>
        </div>
    )
}
