export function ResultsStats() {
    return (
        <section className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3" aria-label="Detailed test statistics">
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] px-3.5 py-3"><small className="text-[var(--mute)]">Raw WPM</small><b className="block text-2xl tabular-nums" id="r-raw">66</b></div>
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] px-3.5 py-3"><small className="text-[var(--mute)]">Correct chars</small><b className="block text-2xl text-[var(--ok)] tabular-nums" id="r-correct">155</b></div>
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] px-3.5 py-3"><small className="text-[var(--mute)]">Incorrect chars</small><b className="block text-2xl text-[var(--bad)] tabular-nums" id="r-incorrect">10</b></div>
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] px-3.5 py-3"><small className="text-[var(--mute)]">Total chars</small><b className="block text-2xl tabular-nums" id="r-total">165</b></div>
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] px-3.5 py-3"><small className="text-[var(--mute)]">Test</small><b className="block text-base tabular-nums" id="r-config">30s · medium · words</b></div>
        </section>
    )
}
