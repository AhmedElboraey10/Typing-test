export function ResultsActions() {
    return (
        <div className="mt-[18px] flex items-center justify-center gap-2.5 text-[13px] text-[var(--mute)]">
            <button className="cursor-pointer rounded-lg border border-[var(--key)] bg-[var(--key)] px-3.5 py-[7px] font-semibold text-[var(--key-ink)] shadow-[0_3px_0_rgba(0,0,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)]" id="again-btn" type="button">Try again</button>
            <button className="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[7px] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)]" type="button" data-view="history">View history</button>
        </div>
    )
}
