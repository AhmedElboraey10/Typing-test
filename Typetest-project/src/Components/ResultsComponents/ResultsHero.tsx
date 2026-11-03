export function ResultsHero() {
    return (
        <section className="mb-4 grid grid-cols-2 gap-4" aria-label="Test result summary">
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-4"><small className="text-[var(--mute)]">WPM</small><b className="block text-[56px] leading-[1.05] font-bold text-[var(--key)] tabular-nums max-[560px]:text-[42px]" id="r-wpm">62</b></div>
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-4"><small className="text-[var(--mute)]">Accuracy</small><b className="block text-[56px] leading-[1.05] font-bold text-[var(--key)] tabular-nums max-[560px]:text-[42px]" id="r-acc">94%</b></div>
        </section>
    )
}
