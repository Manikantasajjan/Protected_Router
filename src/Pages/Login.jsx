import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    let navigate = useNavigate()

    function loginLogic(e){
        e.preventDefault()
        if(email==="rakesh@gmail.com" && password==="123"){
            toast.success("Login success")
            localStorage.setItem("loggedIn", true)
            navigate("/homepage")
        }else{
            toast.error("Invlaid credentials")
        }

    }

  return (
    <>
      <center><h1>Login Page</h1></center>
      <center><form onSubmit={loginLogic}>
        <input type="text" placeholder='Enter Email' 
        required 
        value={email} 
        onChange={(e)=>{setEmail(e.target.value)}}/><br /><br />
        
        <input type="password" placeholder='Enter Password' 
        required 
        value={password} 
        onChange={(e)=>{setPassword(e.target.value)}}/><br /><br />
        
        <button>Login</button>
      </form>
      </center>
    </>
  )
}

export default Login
