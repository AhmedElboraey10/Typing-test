import { Header } from "../Components/HeaderComponents/Header"
import { ResultsActions } from "../Components/ResultsComponents/ResultsActions"
import { ResultsComparison } from "../Components/ResultsComponents/ResultsComparison"
import { ResultsHero } from "../Components/ResultsComponents/ResultsHero"
import { ResultsStats } from "../Components/ResultsComponents/ResultsStats"
import { TypingReview } from "../Components/ResultsComponents/TypingReview"

export function Results() {
    return (
        <div className="mx-auto min-h-screen max-w-[900px] px-4 pt-5 pb-12 font-sora text-[15px] leading-[1.5]">
            <Header currentView="results" />
            <main aria-label="Typing test results">
                <ResultsHero />
                <ResultsComparison />
                <ResultsStats />
                <TypingReview />
                <ResultsActions />
            </main>
        </div>
    )
}
