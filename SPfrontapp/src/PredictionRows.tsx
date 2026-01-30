import type { PredictionRow } from "./PredictionTable";

export default function PredictionRows({predictions} : {predictions : PredictionRow[]})
{
    return (
        <>
            <tr>
                {
                    predictions.map((pred) => (
                        <>
                            <td>{pred.date}</td>
                            <td>{pred.prediction}</td>
                            <td>{pred.actual}</td>
                            <td>{pred.correct ? "CORRECT" : "INCORRECT"}</td>
                        </>
                    ))
                }
            </tr>
        </>
    )
}