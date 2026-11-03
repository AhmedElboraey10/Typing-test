import { Header } from "../Components/HeaderComponents/Header"
import { AttemptsTable } from "../Components/HistoryComponents/AttemptsTable"
import { HistoryStats } from "../Components/HistoryComponents/HistoryStats"
import { WpmHistoryChart } from "../Components/HistoryComponents/WpmHistoryChart"

export function History() {
    return (
        <>
            <Header
                currentView="history"
            />
            <main
                aria-label="Typing test history"
            >
                <HistoryStats />
                <WpmHistoryChart />
                <AttemptsTable />
            </main>
        </>
    )
}
