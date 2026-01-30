export function TechStockTable({
  stocks_and_vals,
}: {
  stocks_and_vals: { name: string; value: number }[];
}) {
  return (
    <>
      <div className="flex flex-col gap-1 border-2 border-gray-100 rounded-xl bg-gradient-to-b from-white to-gray-200 max-h-full">
        <div className="text-white rounded-lg bg-gradient-to-r from-sky-900 to-white mx-3 mt-2 p-1">
          Top Companies Behavior
        </div>
        <div className="bg-gradient-to-r from-white to-gray-200 m-3 border-2 border-gray-200 rounded-xl">
          <table className="table-auto max-h-full">
            <thead>
              <tr className="font-bold">
                <th className="border-r border-b border-gray-200 p-2"> Stock</th>
                <th className="border-r border-gray-200 p-2"> Current Value</th>
              </tr>
            </thead>
            <tbody>
              {stocks_and_vals.map(({ name, value }) => (
                <tr>
                  <td className="border-r border-b border-gray-200 pl-3 py-2"> {name}</td>
                  <td className={["border-b border-gray-200 p-2 text-center", value < 0 ? "text-red-600" : "text-green-800"].join(" ")}>
                    {" "}
                    {value > 0 ? "+" : ""}{value.toFixed(2)} {value < 0 ? "\u25BC" : "\u25B2"} 
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
