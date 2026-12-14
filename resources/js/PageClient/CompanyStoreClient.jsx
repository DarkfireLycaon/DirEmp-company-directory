import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { Link, useNavigate } from 'react-router-dom'
import Config from '../Config'
import Select from '../components/Select'

const CompanyStoreClient = () => {
    const navigate = useNavigate()
          const [nombre, setNombre] = useState('')
          const [email, setEmail] = useState('')
          const [orden, setOrden] = useState(0)
          const [facebook, setFacebook] = useState('')
          const [youtube, setYoutube] = useState('')
          const [tiktok, setTiktok] = useState('')
          const [telefono, setTelefono] = useState('')
          const [direccion, setDireccion] = useState('')
          const [website, setWebsite] = useState('')
          const [descripcion, setDescripcion] = useState('')
          const [urlfoto, setUrlfoto] = useState('')
          const [categoria_id, setCategoria_id] = useState()
          
    
      
          const handleInputChange = async (e) => {
            let files = e.target.files;
            if (files.length === 0) return; // Verifica que haya un archivo seleccionado
        
            let reader = new FileReader();
            reader.readAsDataURL(files[0]);
            reader.onload = (e) => {
                setUrlfoto(e.target.result);
            };
        };
        
          const submitStore = async(e) =>{
              e.preventDefault()
              
              await Config.getCompanyStore({nombre,email,telefono,direccion,website,facebook,youtube,tiktok,descripcion,orden,urlfoto,categoria_id})
              navigate('/client/company')
          }
          const getCategoryId = (v) =>{
            setCategoria_id(v)
            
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
            <label htmlFor="name">Name:</label>
            <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            </div>
            <div className="col-sm-4">
            <label htmlFor="name">Email:</label>
            <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Phone:</label>
            <input
                type="number"
                className="form-control"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Adress:</label>
            <input
                type="text"
                className="form-control"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Order</label>
            <input
                type="number"
                className="form-control"
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Category</label>
            <Select 
             value={categoria_id}
             selected={getCategoryId} />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Website:</label>
            <input
                type="text"
                className="form-control"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Facebook:</label>
            <input
                type="url"
                className="form-control"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Tiktok:</label>
            <input
                type="url"
                className="form-control"
                value={tiktok}
                onChange={(e) => setTiktok(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Youtube:</label>
            <input
                type="url"
                className="form-control"
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
            />
        </div>
        <div className="col-sm-4">
            <label htmlFor="name">Description:</label>
            <textarea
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
                Create Company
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

export default CompanyStoreClient
