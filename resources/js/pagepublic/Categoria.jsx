import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Config from '../Config'
import Modal from '../components/Modal'

const Categoria = () => {
  const {slug} = useParams()
  const [categoria, setCategoria] = useState({})
  const [empresas, setEmpresas] = useState([])
  const navigate = useNavigate()
    const[modal, setModal] = useState(false)
    const[datamodal, setDatamodal] = useState([])

    const getCategoria = async () => {
      try {
        const { data } = await Config.categoryBySlug(slug);
        if (data!==null) {
          setCategoria(data.categoria || {});
          if(data.empresas.length >0){
            setEmpresas(data.empresas);

          }
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error al obtener la categoría:", error);
        navigate("/"); // Redirige en caso de error
      }
    };
    
  useEffect(()=>{
 
   getCategoria();
  }, [slug])
  const showModal = (e,empresa)=>{
    e.preventDefault();
   setModal(true);
   setDatamodal(empresa);
  }
  return (
    <section className="de-section">
      <div className="container">
        <div className="de-section-head">
          <div>
            <p className="de-eyebrow">Category</p>
            <h1 className="mb-0">Companies of {categoria.nombre}</h1>
          </div>
          <a className="btn btn-outline-primary" href="/categories">← All categories</a>
        </div>
        {empresas.length === 0 ? (
          <div className="de-empty">
            <div className="de-empty-icon">🔍</div>
            <h3>No results found</h3>
            <p className="mb-3">There are no companies in this category yet.</p>
            <a className="btn btn-primary" href="/categories">View categories</a>
          </div>
        ) : (
          <div className="row g-4">
            {empresas.map((empresa) => (
              <div className="col-sm-6 col-lg-4" key={empresa.id}>
                <article className="de-card">
                  <div className="de-card-media">
                    {empresa.urlfoto
                      ? <img src={`/img/empresa/${empresa.urlfoto}`} alt={empresa.nombre} loading="lazy" />
                      : <div className="de-card-fallback">{empresa.nombre?.slice(0, 2).toUpperCase()}</div>}
                    {categoria.nombre && <span className="de-card-cat">{categoria.nombre}</span>}
                    <span className="de-card-visits">👁 {empresa.visitas ?? 0}</span>
                  </div>
                  <div className="de-card-body">
                    <h3 className="de-card-title">
                      <a href="#" onClick={(e) => showModal(e, empresa)}>{empresa.nombre}</a>
                    </h3>
                    <p className="de-card-text">{empresa.descripcion}</p>
                    <div className="de-card-meta">
                      {empresa.direccion && <span>📍 {empresa.direccion}</span>}
                      <a href="#" onClick={(e) => showModal(e, empresa)}>View profile →</a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
        {modal && <Modal datamodal={datamodal} close={setModal} />}
      </div>
    </section>
  )
}

export default Categoria
