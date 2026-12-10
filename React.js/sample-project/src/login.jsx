import React, {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Login(){

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
 
    const navigate = useNavigate()

    const login = async(e)=>{
        e.preventDefault()

        try{
            let result = await axios.post(
                "http://localhost:5000/login",
                {email,password}
            )

            localStorage.setItem("token",result.data.token)

            alert(result.data.message)
            navigate("/profile")
        }
        catch(err){
            alert(err.response?.data?.message || err.message)
        }
    }

    return(
        <div className="container">
            <form onSubmit={login}>

                <h2>Login Form</h2>

                <label>Email</label>
                <input type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

            </form>
        </div>
    )
}

export default Login