import { useState } from "react";


type Params = {
    estado: string
    genero:string,
    setEstado: React.Dispatch<React.SetStateAction<"Dead" | "Alive" | "unknown">>
    setGenero: React.Dispatch<React.SetStateAction<"Female" | "Male" | "Genderless" | "unknown">>
}


const Filtro = ({setEstado,setGenero,estado,genero}:Params ) => {
    return(
        <div className="Buscador">

            <button onClick={()=>{
                estado=='Dead'?setEstado('Alive'):estado=='Alive'? setEstado('unknown'):setEstado('Dead')
            }}>estado: {estado}</button>
            <button onClick={()=>{
                genero=='Female'?setGenero('Male'):
                genero=='Male'? setGenero('Genderless'):
                genero=='Genderless'? setGenero('unknown'):
                setGenero('Female')
            }}>genero: {genero}</button>
        </div>
    )
}

export default Filtro;