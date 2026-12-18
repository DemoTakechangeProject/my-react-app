import { Button, TextField } from "@mui/material";
import "../style/AddTeacher.css"
import { useState } from "react";

const AddTeacher = () => {

    const [teacher_id, setTeacher_id] = useState("")
    const [teacher_name, setTeacher_name] = useState("")
    const [teacher_age, setTeacher_age] = useState("")

    const addTeacherInfo = () => {
        // console.log("Teacher Id:",teacher_id);
        // console.log("Teacher Name:",teacher_name);
        // console.log("Teacher Age:",teacher_age);

        const teacher = {
            teacherId: Number(teacher_id),
            teacherName: teacher_name,
            teacherAge: Number(teacher_age)
        }

        // console.log('====================================');
        // console.log(teacher);
        // console.log('====================================');

        const response = fetch("http://localhost:8080/teacher/add",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(teacher)
            }
        )

        console.log('====================================');
        console.log(response);
        console.log('====================================');
    }

    return (
        <div className="container">
            <div className="sub-container">
                <h1>Add Teacher</h1>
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
                    onClick={addTeacherInfo}
                >Add Teacher</Button>
            </div>
        </div>
    )
}

export default AddTeacher;