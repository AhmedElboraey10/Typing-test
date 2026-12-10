import type { Attempt } from '../../utils/attempts'

export function HistoryStats({ attempts }: { attempts: Attempt[] }) {
    const best = attempts.length ? Math.max(...attempts.map(attempt => attempt.wpm)) : 0
    const average = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.wpm, 0) / attempts.length) : 0
    const accuracy = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.accuracy, 0) / attempts.length) : 0

    return (
        <section className="result-stats" aria-label="Typing history summary">
            <Stat label="Best WPM" value={best} id="h-best" tone="key" />
            <Stat label="Average WPM" value={average} id="h-avg" />
            <Stat label="Avg accuracy" value={`${accuracy}%`} id="h-acc" />
            <Stat label="Tests taken" value={attempts.length} id="h-count" tone="mute" />
        </section>
    )
}

function Stat({ label, value, id, tone }: { label: string; value: number | string; id: string; tone?: 'key' | 'mute' }) {
    return (
        <div className="result-cell">
            <small className="rail-label">{label}</small>
            <b id={id} className={tone === 'key' ? 'is-key' : tone === 'mute' ? 'is-mute' : undefined}>{value}</b>
        </div>
    )
}
