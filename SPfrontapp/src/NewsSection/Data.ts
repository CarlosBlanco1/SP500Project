import { API_BASE_URL } from "../Graphs/Data"

export type TermNewsSummary = {
    "Term" : string,
    "Mentions" : number,
    "News" : {
        "Title" : string,
        "Link" : string,
        "ImageUrl" : string
    }
}

export async function fetchrecentnews() : Promise<TermNewsSummary []> {
    const data = await fetch(`${API_BASE_URL}/recent/marketnews`)

    if(!data.ok) throw new Error ("fetching not succesful!")
    
    const response = data.json()

    return response
}