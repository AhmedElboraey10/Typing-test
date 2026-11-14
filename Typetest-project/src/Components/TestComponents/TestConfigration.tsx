import { useState } from "react";

export function TestConfigration() {

    type userConfiguration = {
        time : '15' | '30' | '60' | '120' ,
        level : 'easy' | 'medium' | 'hard' ,
        text : 'words' | 'quotes' ,
        punctuation : boolean ,
        number : boolean
    }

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
        <div
            className="mb-4 flex flex-wrap gap-x-5.5 gap-y-2.5 rounded-[14px] border border-line bg-panel p-4"
            id="config"
        >
            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="duration"
            >
                <span className="mr-0.5 text-[13px] text-mute">
                    Time
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.time === '15' }
                    onClick={ () => changeTime('15') }
                >
                    15
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.time === '30' }
                    onClick={ () => changeTime('30') }
                >
                    30
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.time === '60' }
                    onClick={ () => changeTime('60') }
                >
                    60
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.time === '120' }
                    onClick={ () => changeTime('120') }
                >
                    120
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="level"
            >
                <span className="mr-0.5 text-[13px] text-mute">
                    Level
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.level === 'easy' }
                    onClick={ () => changeLevel('easy') }
                >
                    Easy
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.level === 'medium' }
                    onClick={ () => changeLevel('medium') }
                >
                    Medium
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.level === 'hard' }
                    onClick={ () => changeLevel('hard') }
                >
                    Hard
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="mode"
            >
                <span className="mr-0.5 text-[13px] text-mute">
                    Text
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.text === 'words' }
                    onClick={ () => changeText('words') }
                >
                    Words
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.text === 'quotes' }
                    onClick={ () => changeText('quotes') }
                >
                    Quotes
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
            >
                <span className="mr-0.5 text-[13px] text-mute">
                    Extras
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.punctuation }
                    onClick={ () => changePunctuation( userConfigurationState.punctuation ) }
                >
                    Punctuation
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ userConfigurationState.number }
                    onClick={ () => changeNumber( userConfigurationState.number ) }
                >
                    Numbers
                </button>
            </div>
        </div>
    )
}