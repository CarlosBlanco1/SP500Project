export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export type Period =
| "1D" | "5D" | "1M" |
  "6M" | "1Y" | "5Y" |
  "10Y"| "20Y"| "ALL";

export type DataPoint = readonly [number, number];

export async function fetchsp500( timePeriod : Period, signal? : AbortSignal ) : Promise<DataPoint[]> {

    const data = await fetch(`${API_BASE_URL}/data?range=${timePeriod}`, { signal })
    if (!data.ok) {throw new Error("not sucessful fetch of dataset!")}

    const response = data.json()

    return response
}