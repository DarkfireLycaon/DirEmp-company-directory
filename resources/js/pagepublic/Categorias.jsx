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
    <section className="de-section">
      <div className="container">
        <div className="de-section-head">
          <div>
            <p className="de-eyebrow">Explore</p>
            <h1 className="mb-0">Categories</h1>
          </div>
          <p>Pick a category to see the companies listed in it.</p>
        </div>
        {categorias.length > 0 ? (
          <>
            <div className="de-chips mb-4">
              {categorias.map((categoria) => (
                <a className="de-chip" href={`/categories/${categoria.slug}`} key={`chip-${categoria.id}`}>
                  {categoria.urlfoto && <img src={`/img/categoria/${categoria.urlfoto}`} alt="" loading="lazy" />}
                  {categoria.nombre}
                </a>
              ))}
            </div>
            <div className="row g-4">
              {categorias.map((categoria) => (
                <div className="col-sm-6 col-lg-4" key={categoria.id}>
                  <a className="de-category-card" href={`/categories/${categoria.slug}`}>
                    <div className="de-category-media">
                      {categoria.urlfoto
                        ? <img src={`/img/categoria/${categoria.urlfoto}`} alt={categoria.nombre} loading="lazy" />
                        : <div className="de-card-fallback">{categoria.nombre?.slice(0, 2).toUpperCase()}</div>}
                    </div>
                    <div className="de-category-body">
                      <h3>{categoria.nombre}</h3>
                      <span className="btn btn-primary btn-sm">View →</span>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="row g-4">
            {[1, 2, 3].map((n) => <div className="col-md-4" key={n}><div className="de-skeleton" /></div>)}
          </div>
        )}
      </div>
    </section>
  )
}

export default Categorias
