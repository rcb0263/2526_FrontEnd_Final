import { useState } from "react";


type Params = {
    setFinalText: React.Dispatch<React.SetStateAction<string>>
}


const Buscador = ({setFinalText}:Params ) => {

    const [inputText, setInputText] = useState("")
    return(
        <div className="Buscador">
            <input 
                value={inputText}
                onChange={e=>setInputText(e.target.value)}
                onKeyDown={e=>{
                    if(e.key === "Enter"){
                        setInputText("")
                        setFinalText(inputText)
                    }
                }}
            />
            <button
            onClick={()=>{
                setFinalText(inputText)
            }}>Search</button>
        </div>
    )
}

export default Buscador;