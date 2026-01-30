import { API_BASE_URL } from "../Graphs/Data";

export type RecentRow = {
    Open: number;
    High: number;
    Volume: number;
    Close: number;
    Low: number;
    Dividends: number;
};

export async function fetchrecentrow() : Promise<RecentRow> {
    const data = await fetch(`${API_BASE_URL}/recent`)
    if (!data.ok) { throw new Error("Not succesful request!")}

    const response = (await data.json()) as number[][]

    return {Open: response[0][0], 
        High: response[0][1], 
        Low: response[0][2], 
        Close: response[0][3], 
        Volume: response[0][4], 
        Dividends: response[0][5]}
}

export type TimeFrameMetrics = Record<"2" | "5" | "60" | "250" | "1000", number>

export async function fetchratiosandtrends() : Promise<TimeFrameMetrics[]> 
{
    const data = await fetch(`${API_BASE_URL}/recent/closing/trends`)
    if (!data.ok) {throw new Error("Unsuccesful request!")}

    const closing_and_trend = (await data.json()) as {"Closing Ratios" : TimeFrameMetrics, "Trends" : TimeFrameMetrics}
    const closing_vals = closing_and_trend["Closing Ratios"]
    const trend_vals = closing_and_trend["Trends"]

    return [closing_vals, trend_vals]
}