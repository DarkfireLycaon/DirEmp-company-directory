import React from 'react'
import AuthUser from './AuthUser'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoutes = () => {
  const {getToken} = AuthUser()
  if(!getToken()){
    return <Navigate to ={'/login'}/>
  }
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default ProtectedRoutes;
