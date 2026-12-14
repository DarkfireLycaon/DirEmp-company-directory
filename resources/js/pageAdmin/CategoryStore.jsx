import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { Link, useNavigate } from 'react-router-dom'
import Config from '../Config'

const CategoryStore = () => {
    const navigate = useNavigate()
    const [nombre, setNombre] = useState('')
    const [descripcion, setDescripcion] = useState('')
    const [orden, setOrden] = useState('')
    const [urlfoto, setUrlfoto] = useState('')

    const handleInputChange = async(e)=>{
    let files = e.target.files
    let reader = new FileReader();
    reader.readAsDataURL(files[0])
    reader.onload = (e)=>{
        setUrlfoto(e.target.result)
    }
    }
    const submitStore = async(e) =>{
        e.preventDefault();
        await Config.getCategoryStore({nombre,descripcion,orden,urlfoto})
        navigate('/admin/category')
        
    }
  return (
    <div className="container py-4">
    <div className='row '>
    <Sidebar></Sidebar>
     <div className='col-sm-9 mt-3 mb-3' >
       <div className="card de-panel-card">
        <div className="card-body">
            <form action="" onSubmit={submitStore}>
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
                Create Category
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

export default CategoryStore
