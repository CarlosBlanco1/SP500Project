import { useState } from "react";
import PredictionRows from "./PredictionRows";

export type updownstring = "UP" | "DOWN";

export type PredictionRow = {
  date: string;
  prediction: updownstring;
  actual: updownstring;
  correct: boolean;
};

function PredictionTable() {
  const [predictionrows] = useState<PredictionRow[]>([
    {
      date: "01-01-2003",
      prediction: "UP",
      actual: "UP",
      correct: false,
    },
  ]);

  return (
    <>
      <table className="table-fixed w-1/2">
        <tr>
          <td>Date</td>
          <td>Prediction</td>
          <td>Actual</td>
          <td>Correct</td>
        </tr>
        <PredictionRows predictions={predictionrows}></PredictionRows>
      </table>
    </>
  );
}

export default PredictionTable;