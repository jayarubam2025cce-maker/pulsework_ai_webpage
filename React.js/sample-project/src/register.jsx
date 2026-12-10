import React, {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Register(){

    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const navigate = useNavigate()

    const register = async(e)=>{
        e.preventDefault()

        try{
            let result = await axios.post(
                "http://localhost:5000/register",
                {name,email,password}
            )

            alert(result.data.message)
            navigate("/login")
        }
        catch(err){
            alert(err.response?.data?.message || err.message)
        }
    }

    return(
        <div className="container">
            <form onSubmit={register}>

                <h2>Register Form</h2>

                <label>Name</label>
                <input type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    required
                />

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

                <button type="submit">Register</button>

            </form>
        </div>
    )
}

export default Register