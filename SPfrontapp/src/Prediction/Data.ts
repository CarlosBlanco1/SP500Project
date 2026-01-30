import { API_BASE_URL } from "../Graphs/Data"

export type Prediction = {
    "Confidence" : number,
    "WillTomorrowIncrease": Boolean
}

export async function fetchtodayprediction() : Promise<Prediction> {

    const data = await fetch(`${API_BASE_URL}/predict`)
    
    if (!data.ok) throw new Error("Error while fetching data!")

    const response = data.json()

    return response
}