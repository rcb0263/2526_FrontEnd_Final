import { useState } from "react";
import './style.css'

type Params = {
    estado: string
    genero:string,
    setEstado: React.Dispatch<React.SetStateAction<"Dead" | "Alive" | "unknown">>
    setGenero: React.Dispatch<React.SetStateAction<"Female" | "Male" | "Genderless" | "unknown">>
}


const Filtro = ({setEstado,setGenero,estado,genero}:Params ) => {
    return(
        <div className="FiltroContainer">

            <button onClick={()=>{
                estado=='Dead'?setEstado('Alive'):estado=='Alive'? setEstado('unknown'):setEstado('Dead')
            }}><h3>{estado}</h3></button>
            <button onClick={()=>{
                genero=='Female'?setGenero('Male'):
                genero=='Male'? setGenero('Genderless'):
                genero=='Genderless'? setGenero('unknown'):
                setGenero('Female')
            }}><h3>{genero}</h3></button>
        </div>
    )
}

export default Filtro;