import React, {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import AuthUser from './AuthUser'
import Config from '../Config'
import axios from 'axios'

const Login = () => {
  const {getToken, setToken} = AuthUser()
    const [message, setMessage] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const Navigate = useNavigate()

    useEffect(()=>{
                if(getToken()){
                Navigate('/')
                }
            }, [])

    const  submitLogin = async(e)=>{
            e.preventDefault();
            await axios.get('/sanctum/csrf-cookie').then((response)=>{
              Config.getLogin({password, email})
              .then(({data})=>{
               if(data.success){
                 setToken(
                  data.user,
                  data.token,
                  data.user.roles[0].name
                 )
              
               } else{
                setMessage(data.message)
               }
              })
            })
       
        }
  return (
    <div className='container'>
        <div className='row justify-content-center'>
      <div className='col-sm-4'>
       <div className='card mt-5 mb-5'>
        <div className='card-body'>
         <h1 className='text-center fw-bolder'>Login</h1>
         <input type="text" className='form-control mt-3' placeholder='Email:'
           value={email} onChange={e=>setEmail(e.target.value)}required/>
            <input type="password" className='form-control mt-3' placeholder='Password:'
           value={password} onChange={e=>setPassword(e.target.value)}required/>
           <button onClick={submitLogin} className='btn btn-primary w-100 mt-3'>SEND</button>
           <p className="d-flex justify-content-between">
    <a href="/register" className="btn btn-primary mt-3 w-100">First time? Register</a>
</p>
<a href="/olvide" className="w-100 btn btn-primary mt-3">Forgot your password?</a>

           </div>
        </div>
       </div>
      </div>
    </div>
  )
}

export default Login
