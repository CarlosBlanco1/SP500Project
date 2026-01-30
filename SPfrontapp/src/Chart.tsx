import MostRecentBar from "./MostRecent/MostRecentBar";
import { useQueries } from "@tanstack/react-query";
import { fetchratiosandtrends, fetchrecentrow } from "./MostRecent/Data";
import { TimeFrameChart } from "./MostRecent/TimeFrameChart";

function Chart() {

  const [recent, metrics] = useQueries({
    queries: [
      { queryKey: ["recentRow"], queryFn: () => fetchrecentrow() },
      { queryKey: ["metricsInfo"], queryFn: () => fetchratiosandtrends() },
    ],
  });

  const isBusy = recent.isPending || metrics.isPending
  const isError = recent.isError ?? metrics.isError

  if (isBusy) return <div> Loading ...</div>;
  if (isError) return <div>Error fetching data</div>;
  if (recent.data == undefined || metrics.data == undefined)
    return <div>Data not valid I guess :/</div>;

  return (
    <>
      <div className="flex flex-col gap-4 items-center">
        <MostRecentBar row={recent.data} />
        <div className="flex flex-row max-sm:flex-col md:gap-8 justify-center">
            <TimeFrameChart chartTitle={"Closing Ratios"} timeToMetrics={metrics.data[0]}/>
            <TimeFrameChart chartTitle={"Trends"} timeToMetrics={metrics.data[1]}/>
        </div>
      </div>
    </>
  );
}

export default Chart;
