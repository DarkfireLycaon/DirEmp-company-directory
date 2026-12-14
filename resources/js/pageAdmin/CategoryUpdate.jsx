import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Config from '../Config';
import Sidebar from './Sidebar';
import { Link } from 'react-router-dom';

const CategoryUpdate = () => {
    const navigate = useNavigate()
    const {id} = useParams();
     const [nombre, setNombre] = useState('')
     const [descripcion, setDescripcion] = useState('')
     const [orden, setOrden] = useState('')
     const [urlfoto, setUrlfoto] = useState('foto.jpg')
     const [file, setFile] = useState('')

    useEffect(()=>{
     const getCategoryUpdate = async()=>{
        Config.getCategoryById(id)
        .then(({data})=>{
            setNombre(data.nombre)
            setDescripcion(data.descripcion)
            setOrden(data.orden)
            setUrlfoto(data.urlfoto)
            

        })
     }

     getCategoryUpdate()
    }, [id])
    const submitUpdate = async(ev)=>{
        ev.preventDefault();
        await Config.getCategoryUpdate({nombre, descripcion, orden, urlfoto, file}, id)
        navigate('/admin/category')

    }
    const handleInputChange = async (e) => {
        let files = e.target.files;
        let reader = new FileReader();
        
        if (files.length > 0) {
            setFile(files[0]); // Guarda el archivo en el estado
    
            reader.readAsDataURL(files[0]);
            reader.onload = (e) => {
                setUrlfoto(e.target.result);
            };
        }
    };
    
  return (
<div className="container py-4">
    <div className='row '>
    <Sidebar></Sidebar>
     <div className='col-sm-9 mt-3 mb-3' >
       <div className="card de-panel-card">
        <div className="card-body">
            <form action="" onSubmit={submitUpdate}>
            <div className="form-group row">
                <div className="col-sm-8">
            <label htmlFor="name">Nombre:</label>
            <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            </div>
       
        <div className="col-sm-4">
            <label htmlFor="name">Order:</label>
            <input
                type="number"
                className="form-control"
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Description:</label>
            <input
                type="text"
                className="form-control"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Photo:</label>
            <img src={`/img/categoria/${urlfoto}`} loading='lazy' className='img-fluid img-thumbnail' alt="" />
            <input
                type="file"
                className="form-control"
              
                onChange={(e) => handleInputChange(e)}
            />
        </div>
             <div className="btn-group mt-3">
            <Link to={-1} className="btn btn-secondary">
                Back
            </Link>
            <button type="submit" className="btn btn-primary">
                Update Category
            </button>
        </div>
        </div>
            </form>
        </div>
       </div>
       
       </div> 
   </div>
  </div>
  )
}

export default CategoryUpdate
