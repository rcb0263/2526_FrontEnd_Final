import { CharacterT } from "@/types"
import { FichaLista } from "../FichaLista"
import './style.css'
type Props = {
  characters: CharacterT[]

}

export const Lista = (params: Props) =>{
    const {characters} = params

    return(
        <div className="ListaContainer">
            {characters.map(elem=>
            <FichaLista key={elem.id} character={elem}/>
            )}
        </div>
    )

}