'use client';

import { Personaje } from "@/componentes/Personaje";
import { api } from "@/lib/axios";
import { CharacterT } from "@/types";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import './style.css'
const Page = () => {
  const {id} = useParams();

  const [personaje, setPersonaje]= useState<CharacterT|null>(null);
  const [error, setError]= useState<boolean>(false);
  const [loading, setLoading]= useState<boolean>(false);

    const fetchCharacter = () => {
      try{
        api.get(`/character/${id}`).then((char) => {
            const { data }: { data: CharacterT } = char;
            setPersonaje(data)
        });
      }catch(e){

      }
    }
useEffect(()=>{
    fetchCharacter()
  },[id])

  return (
    <div className="maincontenedor">
        {personaje && <Personaje character={personaje} />}
        {loading && <h1>LOADING...</h1>}
        {error && <h1>ERROR</h1>}
    </div>
  );
}

export default Page;