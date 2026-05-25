import './style.css'



const Paginador = ({next, prev, page, pages, setPage}:{
    next: boolean,
    prev: boolean,
    page: number,
    pages: number,
    setPage: (page: number) => void
}  ) => {
    return(
        <div className="PaginadoContainer">
            {prev && <p className="paginaContainer" onClick={()=>{
                setPage(page-1)
            }}>{"prev"}</p>}
            {page>1 && <p className="paginaContainer" onClick={()=>{
                setPage(1)
            }}>{"1"}</p>}
            {page>2 && <p className="paginaContainer" onClick={()=>{
                setPage(2)
            }}>{"2"}</p>}
            {page>3 && <p className="paginaContainer" onClick={()=>{
                setPage(3)
            }}>{"3"}</p>}
            
            <p className="paginaContainer paginaActual" >{page}</p>
            
            {page<pages-2 && <p className="paginaContainer" onClick={()=>{
                setPage(pages-2)
            }}>{pages-2}</p>}
            {page<pages-1 && <p className="paginaContainer" onClick={()=>{
                setPage(pages-1)
            }}>{pages-1}</p>}
            {page<pages && <p className="paginaContainer" onClick={()=>{
                setPage(pages)
            }}>{pages}</p>}

            {next && <p className="paginaContainer" onClick={()=>{
                setPage(page+1)
            }}>{"next"}</p>}
        </div>
    )
}

export default Paginador;