import React from 'react'
import { useNavigate} from 'react-router-dom'


const HomePage = () => {
    let navigate = useNavigate()
  return (
    <>
      <center><h1>Welcome to HomePage</h1>
      <button onClick={()=>{localStorage.clear()
        navigate ('/')
      }}>Logout</button>

      </center>
    </>
  )
}

export default HomePage
