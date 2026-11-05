import { useState } from "react";

export function TestConfigration() {

    type time = 15 | 30 | 60 | 120;

    const [ time , setTime ] = useState<time | null>( Number( localStorage.getItem('time') ) as time )

    function changeTime ( value : time ) : void {
        setTime( value )
        localStorage.setItem( 'time' , JSON.stringify(value) );
    }

    type level = 'easy' | 'medium' | 'hard';

    const [ level , setLevel ] = useState<level | null>( localStorage.getItem('level') as level )

    function changeLevel( value : level ) : void {
        setLevel( value )
        localStorage.setItem( 'level' , value )
    }

    type text = 'words' | 'quotes';

    const [ text , setText ] = useState<text | null>( localStorage.getItem('text') as text )

    function changeText( value : text ) : void {
        setText( value )
        localStorage.setItem( 'text' , value )
    }

    type extra = 'punctuation' | 'numbers';

    const [ extra , setExtra ] = useState<extra | null>( localStorage.getItem('extra') as extra )

    function changeExtra( value : extra ) : void {
        setExtra( value )
        localStorage.setItem( 'extra' , value )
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
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Time
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ time === 15 }
                    onClick={ () => changeTime(15) }
                >
                    15
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ time === 30 }
                    onClick={ () => changeTime(30) }
                >
                    30
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ time === 60 }
                    onClick={ () => changeTime(60) }
                >
                    60
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ time === 120 }
                    onClick={ () => changeTime(120) }
                >
                    120
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="level"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Level
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ level === 'easy' }
                    onClick={ () => changeLevel('easy') }
                >
                    Easy
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ level === 'medium' }
                    onClick={ () => changeLevel('medium') }
                >
                    Medium
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ level === 'hard' }
                    onClick={ () => changeLevel('hard') }
                >
                    Hard
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="mode"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Text
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ text === 'words' }
                    onClick={ () => changeText('words') }
                >
                    Words
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ text === 'quotes' }
                    onClick={ () => changeText('quotes') }
                >
                    Quotes
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Extras
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ extra === 'punctuation' }
                    onClick={ () => changeExtra('punctuation') }
                >
                    Punctuation
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    aria-pressed={ extra === 'numbers' }
                    onClick={ () => changeExtra('numbers') }
                >
                    Numbers
                </button>
            </div>
        </div>
    )
}
