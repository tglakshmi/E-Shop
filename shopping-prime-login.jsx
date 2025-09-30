import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function PrimeLogin()
{
    const[username,setUsername]=useState(null);
    let navigate=useNavigate();
    function handleNameChange(e)
    {
        setUsername(e.target.value);
    }
    function handleLoginClick()
    {
        window.sessionStorage.setItem('uname',username);
        navigate('/prime');
    }
    return(
     <div>
            <h3>Prime User Login</h3>
            <input type="text" onChange={handleNameChange}/>
            <button className="mx-2 btn btn-success" onClick={handleLoginClick}>Prime Login</button>
        </div>
    );
}