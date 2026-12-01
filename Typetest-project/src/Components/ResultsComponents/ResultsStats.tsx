import { formatConfig, getLastAttempt } from '../../utils/attempts'

export function ResultsStats() {
    const attempt = getLastAttempt()

    return (
        <section className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3" aria-label="Detailed test statistics">
            <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
                <small className="text-mute">Raw WPM</small>
                <b className="block text-2xl tabular-nums" id="r-raw">{attempt?.rawWpm ?? 0}</b>
            </div>
            <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
                <small className="text-mute">Correct chars</small>
                <b className="block text-2xl text-ok tabular-nums" id="r-correct">{attempt?.correct ?? 0}</b>
            </div>
            <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
                <small className="text-mute">Incorrect chars</small>
                <b className="block text-2xl text-bad tabular-nums" id="r-incorrect">{attempt?.incorrect ?? 0}</b>
            </div>
            <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
                <small className="text-mute">Total chars</small>
                <b className="block text-2xl tabular-nums" id="r-total">{attempt?.total ?? 0}</b>
            </div>
            <div className="rounded-[14px] border border-line bg-panel px-3.5 py-3">
                <small className="text-mute">Test</small>
                <b className="block text-base tabular-nums" id="r-config">
                    {attempt ? formatConfig(attempt.config) : 'No test yet'}
                </b>
            </div>
        </section>
    )
}
