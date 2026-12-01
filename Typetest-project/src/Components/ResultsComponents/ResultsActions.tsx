import { useNavigate } from 'react-router'

export function ResultsActions() {
    const navigate = useNavigate()

    return (
        <div
            className="mt-4.5 flex items-center justify-center gap-2.5 text-[13px] text-mute"
        >
            <button
                className="cursor-pointer rounded-lg border border-key bg-key px-3.5 py-1.75 font-semibold text-key-ink shadow-[0_3px_0_rgba(0,0,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key"
                id="again-btn"
                type="button"
                onClick={() => navigate('/')}
            >
                Try again
            </button>

            <button
                className="cursor-pointer rounded-lg border border-line bg-panel px-3.5 py-1.75 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key"
                type="button"
                onClick={() => navigate('/history')}
            >
                View history
            </button>
        </div>
    )
}
