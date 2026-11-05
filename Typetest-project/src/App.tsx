import { Results } from "./Pages/Results"
import { Test } from "./Pages/Test"
import { History } from "./Pages/History"
import { Routes , Route } from "react-router"
import { useState } from "react"

export type ChangeThemeProps = {
    changeTheme: () => void
}

export function App() {

    type Theme = 'light' | 'dark';
    const [ theme , setTheme ] = useState<Theme>('light')

    function changeTheme () {
        setTheme( old => old === 'light' ? 'dark' : 'light' );
        document.documentElement.dataset.theme = theme;
    }

    return (
        <Routes>
            <Route
                index
                element = { <Test changeTheme={ changeTheme } /> }
            />
            <Route
                path="/Results"
                element = { <Results changeTheme={ changeTheme } /> }
            />
            <Route
                path="/History"
                element = { <History changeTheme={ changeTheme } /> }
            />
        </Routes>
    )
}