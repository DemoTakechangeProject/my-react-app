import {useEffect, useState} from "react"

const HelloStudents = () =>{

    const [message,setMessage] = useState("");

    useEffect(()=>{
        fetch("http://localhost:8080/students/getMessage")
        .then((response)=>response.text())
        .then((res)=>setMessage(res));
    
    },[])

    return(
        <h1>{message}</h1>
    )
}

export default HelloStudents;