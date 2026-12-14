import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Config from '../Config';
import { Link } from 'react-router-dom';

const CategoryAll = () => {
      const [categorias, setCategorias] = useState([]); // Inicializar con un arreglo vacío
      const token = sessionStorage.getItem("token");
      useEffect(() => {
        getCategoryAll();
      }, []);
    
      const getCategoryAll = async () => {

            const response = await Config.getCategoryAll(token); 
            
            setCategorias(response.data);
            
    };
    const deleteCategoryById = async(id)=>{
      const isDelete = window.confirm("Delete Category?")
      if(isDelete){
        await Config.getCategoryDeleteById(id)
        getCategoryAll()
      }

    }
  return (
    <div className="container py-4">
    <div className="row">
      <Sidebar />
      <div className="col-sm-9 mt-3 mb-3">
        <div className="card de-panel-card">
          <div className="card-body">
            <Link to={'create'} className='btn btn-primary'>Add Category</Link>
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
               !categorias ? "...Loading..." : categorias.map((categoria) => {
                      return(
                      <tr key={categoria.id}>
                        <td>{categoria.orden}</td> 
                        <td>{categoria.nombre}</td> 
                        <td><Link to={`/admin/category/edit/${categoria.id}`} className='btn btn-primary me-5'>Edit</Link>
                        <button className='btn btn-secondary' onClick={()=>deleteCategoryById(categoria.id)}>Delete</button></td> 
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

export default CategoryAll
