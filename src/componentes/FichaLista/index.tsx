import { CharacterT } from "@/types"
import { useRouter } from "next/navigation"
import'./style.css'
type Props = {
  character: CharacterT

}

export const FichaLista = (params: Props) =>{
    const {character} = params
    const router = useRouter()
    return(
        <div className="infoFicha" onClick={()=>{
            router.push(`character/${character.id}`)
        }}>
            <img src={character.image}/>
            <div >
                <h1>{character.name}</h1>
                <p>Estado: {character.status}</p>
                <p>Genero: {character.gender}</p>
            </div>
        </div>
    )

}