import { useNavigate } from 'react-router'

export function ResultsActions() {
    const navigate = useNavigate()

    return (
        <div className="result-actions">
            <button
                className="keycap keycap--solid"
                id="again-btn"
                type="button"
                onClick={() => navigate('/')}
            >
                Try again
            </button>

            <button
                className="keycap"
                type="button"
                onClick={() => navigate('/history')}
            >
                View history
            </button>
        </div>
    )
}
