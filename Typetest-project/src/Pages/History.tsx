import { Header } from "../Components/HeaderComponents/Header"
import { AttemptsTable } from "../Components/HistoryComponents/AttemptsTable"
import { HistoryStats } from "../Components/HistoryComponents/HistoryStats"
import { WpmHistoryChart } from "../Components/HistoryComponents/WpmHistoryChart"
import type { ChangeThemeProps } from "../App"

export function History( { changeTheme } : ChangeThemeProps ) {
    return (
        <>
            <Header changeTheme={ changeTheme } />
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
