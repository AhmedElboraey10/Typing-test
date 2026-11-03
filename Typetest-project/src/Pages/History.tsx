import { Header } from "../Components/HeaderComponents/Header"
import { AttemptsTable } from "../Components/HistoryComponents/AttemptsTable"
import { HistoryStats } from "../Components/HistoryComponents/HistoryStats"
import { WpmHistoryChart } from "../Components/HistoryComponents/WpmHistoryChart"

export function History() {
    return (
        <div className="mx-auto min-h-screen max-w-[900px] px-4 pt-5 pb-12 font-sora text-[15px] leading-[1.5]">
            <Header currentView="history" />
            <main aria-label="Typing test history">
                <HistoryStats />
                <WpmHistoryChart />
                <AttemptsTable />
            </main>
        </div>
    )
}
