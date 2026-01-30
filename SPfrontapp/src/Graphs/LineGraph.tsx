import { ResponsiveLine, type LineSeries } from "@nivo/line";
import type { DataPoint } from "./Data";

const LineGraph = ( {dataset, darkMode = false} : {dataset : DataPoint [], darkMode? : Boolean}) => {

 const data : LineSeries []= [{
    id : "sp500",
    data : dataset.map(([ts, closeval]) => ({
        x: new Date(ts).toISOString().slice(0, 10),
        y: closeval.toFixed(2)
    }))
  }]

  return (
    <>
      <ResponsiveLine
        data={data}
        margin={{ top: 50, right: 100, bottom: 50, left: 100 }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        axisBottom={{ legend: "Date", legendOffset: 36, tickValues: [data[0].data[0].x, data[0].data[data[0].data.length - 1].x] }}
        axisLeft={{ legend: "Value", legendOffset: -50 }}
        colors={{ scheme: darkMode ? 'dark2' : 'category10' }}
        pointSize={5}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        enablePoints={data[0].data.length < 50 ? true : false}
      />
    </>
  );
}

export default LineGraph