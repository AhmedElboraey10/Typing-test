import { Header } from "../Components/HeaderComponents/Header"
import { ResultsActions } from "../Components/ResultsComponents/ResultsActions"
import { ResultsComparison } from "../Components/ResultsComponents/ResultsComparison"
import { ResultsHero } from "../Components/ResultsComponents/ResultsHero"
import { ResultsStats } from "../Components/ResultsComponents/ResultsStats"
import { TypingReview } from "../Components/ResultsComponents/TypingReview"

export function Results() {
    return (
        <>
            <Header
                currentView="results"
            />
            <main
                aria-label="Typing test results"
            >
                <ResultsHero />
                <ResultsComparison />
                <ResultsStats />
                <TypingReview />
                <ResultsActions />
            </main>
        </>
    )
}
