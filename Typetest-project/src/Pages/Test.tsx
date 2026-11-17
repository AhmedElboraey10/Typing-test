import { Header } from "../Components/HeaderComponents/Header"
import { TestConfigration } from "../Components/TestComponents/TestConfigration"
import { TypingSession } from "../Components/TestComponents/TypingSession"
import { useState } from "react";
import type { ChangeThemeProps } from "../App"

export type userConfiguration = {
    time: '15' | '30' | '60' | '120',
    level: 'easy' | 'medium' | 'hard',
    text: 'words' | 'quotes',
    punctuation: boolean,
    number: boolean
}

export function Test( { changeTheme } : ChangeThemeProps ) {

    const DefaultUserConfiguraion : userConfiguration = {
        time : localStorage.getItem('time') as userConfiguration['time'] || '60' ,
        level : localStorage.getItem('level') as userConfiguration['level'] || "easy" ,
        text : localStorage.getItem('text') as userConfiguration['text'] || "words" ,
        punctuation : localStorage.getItem('punctuation') === 'true' ,
        number : localStorage.getItem('number') === 'true'
    }

    const [ userConfigurationState , setUserConfigurationState ] = useState<userConfiguration> (
        DefaultUserConfiguraion
    )

    function changeTime ( value : userConfiguration['time'] ) : void {
        setUserConfigurationState(
            {
                ...userConfigurationState ,
                time : value
            }
        )
        localStorage.setItem( 'time' , value );
    }

    function changeLevel( value : userConfiguration['level'] ) : void {
        setUserConfigurationState(
            {
                ...userConfigurationState ,
                level : value
            }
        )
        localStorage.setItem( 'level' , value )
    }

    function changeText( value : userConfiguration['text'] ) : void {
        setUserConfigurationState(
            {
                ...userConfigurationState ,
                text : value
            }
        )
        localStorage.setItem( 'text' , value )
    }

    function changePunctuation( value : boolean ) : void {
        setUserConfigurationState(
            {
                ...userConfigurationState ,
                punctuation : !value
            }
        )
        localStorage.setItem( 'punctuation' , `${!value}` )
    }

    function changeNumber( value : boolean ) : void {
        setUserConfigurationState(
            {
                ...userConfigurationState ,
                number : !value
            }
        )
        localStorage.setItem( 'number' , `${!value}` )
    }
    return (
        <>
            <Header changeTheme={ changeTheme } />
            <main
                aria-label="Typing speed test"
            >
                <TestConfigration
                    changeTime = {changeTime}
                    changeText = {changeText}
                    changeLevel = {changeLevel}
                    changeNumber = {changeNumber}
                    changePunctuation = {changePunctuation}
                    userConfigurationState = {userConfigurationState}
                />
                <TypingSession
                    userConfigurationState = {userConfigurationState}
                />
            </main>
        </>
    )
}

export type changeConfigProps = {
    changeTime: ( value : userConfiguration['time'] ) => void ,
    changeText: ( value : userConfiguration['text'] ) => void ,
    changeLevel: ( value : userConfiguration['level'] ) => void ,
    changeNumber: ( value : userConfiguration['number'] ) => void ,
    changePunctuation: ( value : userConfiguration['punctuation'] ) => void ,
    userConfigurationState: userConfiguration
}