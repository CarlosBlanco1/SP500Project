import type { TimeFrameMetrics } from "./Data";

export function TimeFrameChart({
  chartTitle,
  timeToMetrics,
}: {
  chartTitle: string;
  timeToMetrics: TimeFrameMetrics;
}) {
  return (
    <>
      <div className="rounded-xl shadow-xl border-2 border-gray-200">
        <div className="px-3 py-1 m-3 font-semibold rounded-lg text-white bg-gradient-to-r from-sky-900 to-white">
          {chartTitle}
        </div>
        <div className="mx-3 mb-3 border border-gray-200 rounded-lg bg-gradient-to-r from-white to-gray-200">
          <table className="table-auto">
            <thead className="font-bold">
              <tr>
                <th className="border-r border-b border-gray-200 px-4">
                  Period
                </th>
                <th className="border-b border-gray-200 px-4">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-r border-b border-gray-200 px-4">
                  |&nbsp;Last 2 days
                </td>
                <td className="border-b border-gray-200 px-4">
                  {timeToMetrics[2].toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="border-r border-b border-gray-200 px-4">
                  |&nbsp;Last 5 days
                </td>
                <td className="border-b border-gray-200 px-4">
                  {timeToMetrics[5].toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="border-r border-b border-gray-200 px-4">
                  |&nbsp;Last 60 days
                </td>
                <td className="border-b border-gray-200 px-4">
                  {timeToMetrics[60].toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="border-r border-b border-gray-200 px-4">
                  |&nbsp;Last 250 days
                </td>
                <td className="border-b border-gray-200 px-4">
                  {timeToMetrics[250].toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="border-r border-b border-gray-200 px-4">
                  |&nbsp;Last 1000 days
                </td>
                <td className="border-b border-gray-200 px-4">
                  {timeToMetrics[1000].toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
