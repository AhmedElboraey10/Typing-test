import { Results } from "./Pages/Results"
import { Test } from "./Pages/Test"
import { History } from "./Pages/History"
import { Routes , Route } from "react-router"

export function App() {
    return (
        <Routes>
            <Route
                index
                element = { <Test /> }
            />
            <Route
                path="/Results"
                element = { <Results /> }
            />
            <Route
                path="/History"
                element = { <History /> }
            />
        </Routes>
    )
}
