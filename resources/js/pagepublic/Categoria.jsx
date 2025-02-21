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
    <div className='container pg-5 pt-5'>
    <div className='row justify-content-center'>
        <div className='col-sm-8'>
        
<h1 className='text-center fw-bolder mb-5 mt-5 fs-3'>Companies of {categoria.nombre}</h1>
{empresas.length === 0 && <p className='text-center fw-bolder'>No results found</p>}
          
          {
            empresas.map((empresa)=>{
              return(
                <div className=' card mt-3 mb-3' key={empresa.id}>
                <div className="card-body">
                  <h3 className='fw-bolder'>
                    <a href="#" onClick={(e)=>showModal(e,empresa)} className='text-decoration-none'>{empresa.nombre}</a>
                  </h3>
                  
                  <p>{empresa.descripcion}</p>
                </div>
                </div>
              )
            })
          }
                 { modal && <Modal datamodal={datamodal} close={setModal}/>}

          </div>
          </div>
          </div>
         
  )
}

export default Categoria
