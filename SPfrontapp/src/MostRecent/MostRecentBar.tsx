import type { RecentRow } from "./Data";

function MostRecentBar({ row }: { row: RecentRow }) {
  return (
    <>
      <div className="flex flex-col gap-2 rounded-xl border-2 border-gray-200 shadow-xl bg-gradient-to-r from-white to-gray-200">
        <div className="font-semibold pt-2 pl-3">Most Recent Values </div>
        <div className="border-gray-300 border rounded-xl mx-3 mb-3">
            <div className="grid md:grid-cols-3 px-3">
            <div className="flex items-center gap-2 border-b border-r border-gray-200">
                <div className="font-light p-1">Open:</div>
                <div>{row.Open.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2 border-b border-r border-gray-200">
                <div className="font-light p-1">High:</div>
                <div>{row.High.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2 border-b border-gray-200">
                <div className="font-light p-1">Volume:</div>
                <div>{row.Volume.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2 border-r border-gray-200">
                <div className="font-light p-1">Close:</div>
                <div>{row.Close.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2 border-r border-gray-200">
                <div className="font-light p-1">Low:</div>
                <div>{row.Low.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
                <div className="font-light p-1">Dividends:</div>
                <div>{row.Dividends.toFixed(2)}</div>
            </div>
            </div>
        </div>
      </div>
    </>
  );
}

export default MostRecentBar;
