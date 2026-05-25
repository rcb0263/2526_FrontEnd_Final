import { InfoT } from "@/types";
import { api } from "./axios";

export const getPaginaPorId = async(id: number)=>{
    const response = await api.get(`/character?page=${id}`)
    console.log(response)
    const pagina:InfoT = response.data
    return pagina;
}