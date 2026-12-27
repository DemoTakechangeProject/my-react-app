import { Button, TextField } from "@mui/material";
import "../style/AddTeacher.css"
import { useState,useEffect } from "react";

const UpdateTeacher = ({teacherData}) => {

    const {teacherId,teacherName,teacherAge} = teacherData;

    const [teacher_id, setTeacher_id] = useState(teacherId) // 1
    const [teacher_name, setTeacher_name] = useState(teacherName) // Amit
    const [teacher_age, setTeacher_age] = useState(teacherAge) // 29


    const updateTeacher = () =>{
        const teacher = {
            teacherId: Number(teacher_id), // 1
            teacherName: teacher_name,     // Rahul Jadhav
            teacherAge: Number(teacher_age) // 30
        }

        const res = fetch(`http://localhost:8080/teacher/update/${teacher_id}`,{
            method:"PUT",
            headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(teacher)
        })

        console.log('====================================');
        console.log(res);
        console.log('====================================');
        
    }

    

    return (
        <div className="container">
            <div className="sub-container">
                <h1>Update Teacher</h1>
                <TextField
                    value={teacher_id}
                    id="outlined-required"
                    label="Teacher ID"
                    onChange={(e) => setTeacher_id(e.target.value)}
                />
                <TextField
                    value={teacher_name}
                    id="outlined-required"
                    label="Teacher Name"
                    onChange={(e) => setTeacher_name(e.target.value)}
                />
                <TextField
                    value={teacher_age}
                    id="outlined-required"
                    label="Teacher Age"
                    onChange={(e) => setTeacher_age(e.target.value)}
                />
                <Button
                    variant="contained"
                    onClick={()=>updateTeacher()}
                >Update Teacher</Button>
            </div>
        </div>
    )
}

export default UpdateTeacher