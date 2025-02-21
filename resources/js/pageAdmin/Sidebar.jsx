import React from 'react'
import { NavLink } from 'react-router-dom'
const Sidebar = () => {
  return (

      <div className="col-sm-3 pt-3 pb-3">
        <div className="list-group text-decoration-hover">
        <NavLink to={'/admin'} className={({ isActive }) => 
            (isActive ? "list-group-item active" : "list-group-item")
          }
        >Home</NavLink>
            <NavLink to={'/admin/user'} className={({ isActive }) => 
            (isActive ? "list-group-item active" : "list-group-item")
          }
        >User</NavLink>
            <NavLink to={'/admin/category'} className={({ isActive }) => 
            (isActive ? "list-group-item active" : "list-group-item")
          }
        >Categories</NavLink>
            <NavLink to={'/admin/company'} className={({ isActive }) => 
            (isActive ? "list-group-item active" : "list-group-item")
          }
        >Company</NavLink>
        </div>
      </div>
    
  )
}

export default Sidebar
