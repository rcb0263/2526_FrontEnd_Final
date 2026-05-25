'use client'
import Buscador from "@/componentes/Buscador";
import Filtro from "@/componentes/Filtro";
import { Lista } from "@/componentes/Lista";
import Paginador from "@/componentes/Paginador";
import { api } from "@/lib/axios";
import { CharacterT, InfoT } from "@/types";
import { useState, useEffect, SetStateAction } from "react";
import './style.css'
export const Page = () => {
    const [pagina, setPagina] = useState<InfoT|null>(null)
    const [personajes, setPersonajes] = useState<CharacterT[]|null>(null)
    const [page,  setPage] = useState<number>(1)
    const [finalInput, setFinalInput]= useState<string>('');
    const [estado,  setEstado] = useState<"Dead" | "Alive" | "unknown">('Alive')
    const [genero,  setGenero] = useState<"Female" | "Male" | "Genderless" | "unknown">('Male')

    const fetchCharacters = () => {
      try{
        api.get(`/character?page=${page}&name=${finalInput}&status=${estado}&gender=${genero}`).then((e) => {
            const { data }: { data: InfoT } = e;
            setPagina(data);
            const chars:CharacterT[] = data.results.filter(char=>
              char.status==estado && char.gender == genero
            )
            setPersonajes(chars)
        });
      }catch(e){

      }
    }
    useEffect(()=>{
        fetchCharacters()
    },[page, finalInput, estado, genero])

    return (
    <div className="principal">
      <Filtro setEstado={setEstado} setGenero={setGenero} estado={estado} genero={genero}/>
      <Buscador setFinalText={setFinalInput}/>
      {personajes && <Lista characters={personajes}/>}

      {pagina && <Paginador 
        next={!!pagina?.info.next}
        prev={!!pagina?.info.prev}
        page={page}
        setPage={(e) => {
          setPage(e);
        } } 
        pages={pagina?.info.pages}/>}
    </div>
    )
}
export default Page