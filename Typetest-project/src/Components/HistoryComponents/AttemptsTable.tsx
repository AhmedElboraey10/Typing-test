const tableCell = "whitespace-nowrap border-b border-line px-2.5 py-[9px] text-left"
const headingCell = `${ tableCell } text-[13px] font-medium text-mute`
const bestResultCell = `${ tableCell } bg-[color-mix(in_srgb,var(--key)_12%,transparent)]`

export function AttemptsTable() {
    return (
        <section
            className="rounded-[14px] border border-line bg-panel p-4"
            aria-labelledby="attempts-title"
        >
            <div
                className="mb-2 flex items-center justify-between"
            >
                <h2
                    className="m-0 text-[15px] font-bold"
                    id="attempts-title"
                >
                    Last 10 attempts
                </h2>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-3.5 py-1.75 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key"
                    id="clear-history"
                    type="button"
                >
                    Clear history
                </button>
            </div>

            <div
                className="overflow-x-auto"
            >
                <table
                    className="w-full min-w-140 border-collapse tabular-nums"
                    id="h-table"
                >
                    <thead>
                        <tr>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                Date
                            </th>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                WPM
                            </th>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                vs previous
                            </th>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                Raw
                            </th>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                Accuracy
                            </th>
                            <th
                                className={ headingCell }
                                scope="col"
                            >
                                Test
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            className="best"
                        >
                            <td
                                className={ bestResultCell }
                            >
                                Today, 14:20
                            </td>
                            <td
                                className={ bestResultCell }
                            >
                                <b>
                                    62
                                </b> ★
                            </td>
                            <td
                                className={ `${ bestResultCell } text-ok` }
                            >
                                +4
                            </td>
                            <td
                                className={ bestResultCell }
                            >
                                66
                            </td>
                            <td
                                className={ bestResultCell }
                            >
                                94%
                            </td>
                            <td
                                className={ bestResultCell }
                            >
                                30s · medium · words
                            </td>
                        </tr>

                        <tr>
                            <td
                                className={ tableCell }
                            >
                                Today, 14:12
                            </td>
                            <td
                                className={ tableCell }
                            >
                                58
                            </td>
                            <td
                                className={ `${ tableCell } text-bad` }
                            >
                                −3
                            </td>
                            <td
                                className={ tableCell }
                            >
                                63
                            </td>
                            <td
                                className={ tableCell }
                            >
                                92%
                            </td>
                            <td
                                className={ tableCell }
                            >
                                30s · medium · words
                            </td>
                        </tr>

                        <tr>
                            <td
                                className={ tableCell }
                            >
                                Yesterday
                            </td>
                            <td
                                className={ tableCell }
                            >
                                61
                            </td>
                            <td
                                className={ `${ tableCell } text-ok` }
                            >
                                +2
                            </td>
                            <td
                                className={ tableCell }
                            >
                                64
                            </td>
                            <td
                                className={ tableCell }
                            >
                                95%
                            </td>
                            <td
                                className={ tableCell }
                            >
                                60s · hard · quotes
                            </td>
                        </tr>

                        <tr>
                            <td
                                className={ tableCell }
                            >
                                Yesterday
                            </td>
                            <td
                                className={ tableCell }
                            >
                                59
                            </td>
                            <td
                                className={ `${ tableCell } text-ok` }
                            >
                                +6
                            </td>
                            <td
                                className={ tableCell }
                            >
                                62
                            </td>
                            <td
                                className={ tableCell }
                            >
                                96%
                            </td>
                            <td
                                className={ tableCell }
                            >
                                15s · easy · words
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div
                className="p-7 text-center text-mute"
                id="h-empty"
                hidden
            >
                No tests yet. Finish a test and it shows up here.
            </div>
        </section>
    )
}
