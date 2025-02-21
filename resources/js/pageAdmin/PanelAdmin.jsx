import React from 'react'
import Sidebar from './Sidebar'

const PanelAdmin = () => {
  return (
   <div className="container bg-light">
     <div className='row justify-content-center mt-5 mb-5'>
      <div className='col-sm-9'>
        <h1 className='text-center'>Admin</h1>
        <Sidebar></Sidebar>
        </div> 
    </div>
   </div>
  )
}

export default PanelAdmin
