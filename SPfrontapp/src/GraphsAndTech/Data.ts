import { API_BASE_URL, type DataPoint } from "../Graphs/Data"

export async function fetchsee() : Promise<DataPoint[]> {
    const data = await fetch(`${API_BASE_URL}/data/see`)
    if (!data.ok) {throw new Error("not sucessful fetch of dataset!")}

    const response = data.json()

    return response
}

export async function fetchtechstocks() : Promise<{name : string, value : number} []>
{
    const data = await fetch(`${API_BASE_URL}/recent/techstocks`)
    if (!data.ok) {throw new Error("not succesful fetch!")}

    const response = data.json()

    return response
}