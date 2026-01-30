import { useEffect, useMemo, useState} from "react";
import { fetchsp500, type Period } from "./Graphs/Data";
import LineGraph from "./Graphs/LineGraph";
import TimePeriodSelector from "./TimePeriodSelector";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import TrendBar from "./TrendBar";

function MarketSnapshot() {
  const DEFAULT_PERIOD : Period = "1M"

  const [range, setRange] = useState<Period>(DEFAULT_PERIOD)
  const queryClient = useQueryClient()

  const queryKey = useMemo(() => ["sp500", range], [range])

  const {data, isLoading, isFetching, error} = useQuery({
    queryKey,
    queryFn: ( {signal} ) => fetchsp500(range, signal)
  })

  useEffect(() => {
    
    queryClient.prefetchQuery(
      {
        queryKey: ["ALL"],
        queryFn: ( {signal} ) => (fetchsp500("ALL", signal))
      }
    )
  }, [queryClient])
  

  if(isLoading || isFetching) return <div>Loading...</div>
  if(error instanceof Error) return <div>Error fetching data I guess: {error.message}</div>
  if(data == undefined) return <div>Data is not valid I guess :/</div>

  return (
    <>
      <div className="flex flex-row max-sm:flex-col gap-2 mb-5 h-[25em] max-md:h-[20em] max-sm:h-[35em]">
        <div className="w-1/2 max-sm:w-full max-sm:h-[20em] max-sm:mb-10 ">
          <h1 className="rounded-lg bg-gradient-to-r from-sky-900 to-white text-white p-2">Today's Market Snapshot</h1>
          <div className="h-full max-sm:h-[20em] border-gray-200 border rounded-xl" style={{maxHeight: '90%'}}>
            <LineGraph dataset={data}/>
          </div>
        </div>
        <div className="w-1/2 max-sm:w-full flex flex-col justify-center content-center gap-2">
          <TimePeriodSelector selected={range} setSelected={setRange}/>
          <TrendBar data={data} period={range}/>
        </div>
      </div>
    </>
  );
}

export default MarketSnapshot;
