import { CharacterT } from "@/types"
import'./style.css'
import { useRouter } from "next/navigation"
type Props = {
  character: CharacterT
}

export const Personaje = (params: Props) =>{
    const {character} = params
        const router = useRouter()
    return(
        <div className="paginaPersonaje">
            <button className="botonHome"
            onClick={()=>{
                router.push('/')
            }}><h2>Home</h2></button>
            <div className="infoContainer">
            <img src={character.image}/>
            <div >
                <h1>{character.name}</h1>
                <h3>Genero: {character.gender}</h3>
                <h3>Estado: {character.status}</h3>
                <h3>Especie: {character.species}</h3>
                <h3>Id: {character.id}</h3>
                <h3>Origen: {character.origin.name}</h3>
                <h3>Localizacion: {character.location.name}</h3>
            </div>
        </div>
        </div>
    )

}