import { Button, TextField } from "@mui/material";
import "../style/AddTeacher.css"
import { useState,useEffect } from "react";

const UpdateTeacher = ({teacherData}) => {

    const {teacherId,teacherName,teacherAge} = teacherData;

    const [teacher_id, setTeacher_id] = useState(teacherId) // 101
    const [teacher_name, setTeacher_name] = useState(teacherName) // Amit
    const [teacher_age, setTeacher_age] = useState(teacherAge) // 29

    useEffect(()=>{
        console.log('====================================');
        console.log("TeacherData:",teacherData);
        console.log('====================================');
    },[])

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
                    // onClick={addTeacherInfo}
                >Update Teacher</Button>
            </div>
        </div>
    )
}

export default UpdateTeacher