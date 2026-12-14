import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Config from '../Config';
import { Link } from 'react-router-dom';

const CompanyClientAll = () => {
        const [companias, setCompanias] = useState([]); // Inicializar con un arreglo vacío
        
              useEffect(() => {
                getCompanyAll();
              }, []);
            
              const getCompanyAll = async () => {
        
                    const response = await Config.getCompanyAllClient(); // Pasar el token a la API
                    
                    setCompanias(response.data)
                    
            }
              const deleteCompanyById = async(id)=>{
                  const isDelete = window.confirm("Delete Company?")
                  if(isDelete){
                    await Config.getCompanyDeleteByIdClient(id)
                    getCompanyAll()
                  }
            
                }
  return (
    <div className="container py-4">
    <div className="row">
      <Sidebar></Sidebar>
      <div className="col-sm-9 mt-3 mb-3">
        <div className="card de-panel-card">
          <div className="card-body">
            <Link to={'create'} className='btn btn-primary'>Add Company</Link>
            <table className="table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Name</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
               !companias ? "...Loading..." : companias.map((compania) => {
                      return(
                      <tr key={compania.id}>
                        <td>{compania.orden}</td> 
                        <td>{compania.nombre}</td> 
                        <td><Link to={`/client/company/edit/${compania.id}`} className='btn btn-primary me-5'>Edit</Link>
                        <button className='btn btn-secondary' onClick={()=>deleteCompanyById(compania.id)}>Delete</button> </td> 
                      </tr>
                      )
                    } 
                  )
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default CompanyClientAll
