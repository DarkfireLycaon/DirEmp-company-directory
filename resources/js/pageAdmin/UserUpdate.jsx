import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Config from '../Config';
import Sidebar from './Sidebar';
import { Link } from 'react-router-dom';

const UserUpdate = () => {
    const navigate = useNavigate()
    const {id} = useParams();
    const [name, setName] = useState("");
    const [aprobado, setAprobado] = useState(false);

    useEffect(()=>{
     const getUserById = async()=>{
        Config.getUserById(id)
        .then(({data})=>{
            setName(data.name)
            setAprobado(data.aprobado)
        })
     }
     getUserById()
    }, [id])
    const submitUpdate = async(ev)=>{
        ev.preventDefault()
        await Config.getUserUpdate({name, aprobado}, id)
        navigate('/admin/user')

    }
  return (
    <div className="container py-4">
            <div className="row">
                <Sidebar />
                <div className="col-sm-9 mt-3 mb-3">
                    <div className="card de-panel-card">
                        <div className="card-header">Edit User</div>
                        <div className="card-body">
                            <form onSubmit={submitUpdate}>
                                <div className="col-sm-12 mb-3">
                                    <label htmlFor="name">Nombre:</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="col-sm-12 mb-3">
                                    <div className="form-check form-switch">
                                        <input
                                            id="aprobado"
                                            role="switch"
                                            type="checkbox"
                                            className="form-check-input"
                                            checked={aprobado} // Use boolean value
                                            onChange={(e) => setAprobado(e.target.checked)}
                                        />
                                        <label className="form-check-label" htmlFor="aprobado">
                                            Approved
                                        </label>
                                    </div>
                                </div>
                                <div className="btn-group mt-3">
                                    <Link to={-1} className="btn btn-secondary">
                                        Back
                                    </Link>
                                    <button type="submit" className="btn btn-primary">
                                        Update User
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default UserUpdate
