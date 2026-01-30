import { useQueries } from "@tanstack/react-query";
import { fetchsee, fetchtechstocks } from "./GraphsAndTech/Data";
import LineGraph from "./Graphs/LineGraph";
import { TechStockTable } from "./GraphsAndTech/TechStockTable";

export function GraphAndTech() {
  const [seedata, techdata] = useQueries({
    queries: [
      { queryKey: ["seeData"], queryFn: () => fetchsee() },
      { queryKey: ["techData"], queryFn: () => fetchtechstocks() },
    ],
  });

  const isBusy = seedata.isPending || techdata.isPending;
  const isError = seedata.isError ?? techdata.isError;

  if (isBusy) return <div>Loading...</div>;
  if (isError) return <div>An Error has ocurred!</div>;
  if (seedata.data == undefined || techdata.data == undefined)
    return <div>data is undefined!</div>;

  const diff = seedata.data.at(-1)![1] - seedata.data.at(0)![1];
  const month_pct_change = (diff / seedata.data.at(0)![1]) * 100;

  return (
    <>
      <div className="flex flex-row max-sm:flex-col gap-8 rounded-xl bg-gradient-to-b from-white to-gray-100 border-gray-200 border-2 shadow-lg p-3 mt-5 h-[30em] max-md:h-[27em] max-sm:h-[50em]">
        <div className="h-full md:w-1/2 flex flex-col">
          <div className="font-bold ml-1">
            Shangai Stock Exchange Last Month
          </div>
          <div className="ml-1 flex flex-row gap-1">
            <p>Last Month : </p>
            <p
              className={
                month_pct_change < 0 ? "text-red-600" : "text-green-800"
              }
            >
              {month_pct_change > 0 ? "+" : ""}
              {month_pct_change.toFixed(2)}%{" "}
              {month_pct_change < 0 ? "\u25BC" : "\u25B2"}
            </p>
          </div>
          <div className="border-gray-200 border-2 rounded-xl md:flex-1 max-sm:h-[20em]">
            <LineGraph dataset={seedata.data} darkMode={true} />
          </div>
        </div>
        <div className="h-full">
          <TechStockTable stocks_and_vals={techdata.data} />
        </div>
      </div>
    </>
  );
}
