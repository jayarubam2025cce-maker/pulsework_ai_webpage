import React, {useState,useEffect} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Profile(){

    const [user,setUser] = useState(null)

    const navigate = useNavigate()

    const getProfile = async()=>{

        let token = localStorage.getItem("token")

        if(!token){
            navigate("/login")
            return
        }

        try{
            let result = await axios.get(
                "http://localhost:5000/profile",
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            )

            setUser(result.data)
        }
        catch(err){
            alert(err.response?.data?.message || err.message)

            if(err.response?.status === 401){
                localStorage.removeItem("token")
                navigate("/login")
            }
        }
    }

    useEffect(()=>{
        getProfile()
    },[])

    const logout = ()=>{
        localStorage.removeItem("token")
        navigate("/login")
    }

    return(
        <div className="container">
            <div className="profile">

                <h2>My Profile</h2>

                {user && (
                    <div>
                        <h3>Welcome {user.name}</h3>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                    </div>
                )}

                <button onClick={logout}>Logout</button>

            </div>
        </div>
    )
}

export default Profile