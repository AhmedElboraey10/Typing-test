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
    const [ theme , setTheme ] = useState<Theme>( ( localStorage.getItem('theme') as Theme ) || 'dark' );

    function changeTheme() {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = newTheme;
        localStorage.setItem( 'theme' , newTheme );
        setTheme( newTheme );
    }

    return (
        <Routes>
            <Route
                index
                element = { <Test changeTheme={ changeTheme } /> }
            />
            <Route
                path="/results"
                element = { <Results changeTheme={ changeTheme } /> }
            />
            <Route
                path="/history"
                element = { <History changeTheme={ changeTheme } /> }
            />
        </Routes>
    )
}
