import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Config from '../Config';
import { Link } from 'react-router-dom';

const UserAll = () => {
  const [users, setUsers] = useState([]); // Inicializar con un arreglo vacío
  
  useEffect(() => {
    getUserAll();
  }, []);

  const getUserAll = async () => {
        
        const response = await Config.getUserAll(); // Pasar el token a la API
        setUsers(response.data);
    
        
};

  return (
    <div className="container py-4">
      <div className="row">
        <Sidebar />
        <div className="col-sm-9 mt-3 mb-3">
          <div className="card de-panel-card">
            <div className="card-body">
              <table className="table">
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {
                 !users ? "...Loading..." : users.map((user) => {
                        return(
                        <tr key={user.id}>
                          <td>{user.id}</td> 
                          <td>{user.name}</td> 
                          <td><Link to={`/admin/user/edit/${user.id}`} className='btn btn-primary'>Edit</Link></td> 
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
  );
};

export default UserAll;
