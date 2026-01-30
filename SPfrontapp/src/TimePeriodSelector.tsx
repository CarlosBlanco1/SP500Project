import type { Period } from "./Graphs/Data";

function TimePeriodSelector({
  selected,
  setSelected,
}: {
  selected: Period;
  setSelected: React.Dispatch<React.SetStateAction<Period>>;
}) {
  const Periods : Period [] = ["1D", "5D", "1M", "6M", "1Y", "5Y", "10Y", "20Y", "ALL"];
  return (
    <>
      <div className="grid grid-cols-4 w-5/6 max-md:w-[95%] h-4/6 px-4 py-5 gap-2 rounded-xl shadow-lg border border-gray-200">
        {Periods.map((p) => (
          <div
            className={[
              p == "ALL" ? "col-span-4" : "col-span-1",
              "border border-gray-300 text-center content-center rounded-xl shadow-lg", // puede faltar un col-start-1/2/3/4 
              p == selected ? "bg-gradient-to-r from-sky-900 to-sky-700 text-white" : "bg-gradient-to-r from-gray-100 to-gray-300",
            ].join(" ")}
            onClick={() => setSelected(p)}
          >
            {p}
          </div>
        ))}
      </div>
    </>
  );
}

export default TimePeriodSelector;
