import type { DataPoint, Period } from "./Graphs/Data";

function TrendBar({ data, period }: { data: DataPoint[]; period: Period }) {
  const period_to_desc: Record<Period, string> = {
    "1D": "Today's price",
    "5D": "In last 5 days",
    "1M": "In last month",
    "6M": "In last 6 months",
    "1Y": "In last year",
    "5Y": "In last 5 years",
    "10Y": "In last 10 years",
    "20Y": "In last 20 years",
    ALL: "All time",
  };

  if (data.length == 1) {
    return (
      <>
        <div className="flex flex-row w-5/6 border border-black px-4">
          <div>{period_to_desc[period]} </div>
          <div>{data.at(0)![1]}</div>
        </div>
      </>
    );
  }

  const diff = data.at(-1)![1] - data.at(0)![1];
  const perc_diff = ((diff / data.at(0)![1]) * 100).toFixed(2);

  return (
    <>
      <div className="flex flex-row justify-center w-5/6 max-md:w-[95%] border border-gray-200 px-4 rounded-xl p-4 shadow-lg bg-gradient-to-r from-gray-100 to-gray-300">
        <div className="font-bold">TREND:&nbsp;</div>
        <div className={[diff < 0 ? "text-red-600" : "text-green-800", "font-bold"].join(" ")}>
          {" "}
          {diff < 0 ? "  " : " +"}
          {diff.toFixed(2)} ({perc_diff}%) {diff < 0 ? "\u25BC" : "\u25B2"}
        </div>
        <div>&nbsp;{period_to_desc[period]}</div>
      </div>
    </>
  );
}

export default TrendBar;
