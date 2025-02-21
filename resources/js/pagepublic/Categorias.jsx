import React, { useEffect, useState } from 'react'
import Config from '../Config';
const Categorias = () => {
    const [categorias, setCategorias] = useState([]);

    const getCategorias = async()=>{
        const response = await Config.categoryAll()
        
        setCategorias(response.data)
    }
    useEffect(()=>{
    getCategorias()
    },[]);
    
 
  return (
    <div className='container pb-5 pt-5'>
        <div className='row justify-content-center'>
            <div className='col-sm-10'>
<h1 className='text-center fw-bolder fs-1 text-primary'>Categories</h1>
<div className="row mt-5">
{categorias.map((categoria)=>{
    return(
        <div className="col-sm-4" key={categoria.id}>
            <div className='card card h-100 d-flex flex-column'>
            <div className="card-body ">
                <img src={`/img/categoria/`+ categoria.urlfoto} className='mx-auto d-block rounded-pill img-fluid' alt="" />
            </div>
            
            <div className="card-footer">
            <a href={`/categories/${categoria.slug}`} className='btn btn-primary w-100'>{categoria.nombre}</a>
            </div>
            </div>
        </div>
    )
})}
</div>
            </div>

        </div>
      
    </div>
  )
}

export default Categorias
