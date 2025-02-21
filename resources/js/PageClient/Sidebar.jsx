import React from 'react'
import { NavLink } from 'react-router-dom'
const Sidebar = () => {
  return (
      <div className="col-sm-3 pt-3 pb-3">
           <div className="list-group text-decoration-hover">
         
               <NavLink to={'/client/company'} className={({ isActive }) => 
               (isActive ? "list-group-item active" : "list-group-item")
             }
           >Company</NavLink>
           </div>
        
         </div>
  )
}

export default Sidebar
