import { useEffect, useState } from "react"
import "../style/AddTeacher.css"
import { Button, TextField } from "@mui/material";
import { Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material"

const TeacherById = () => {

    const [tid, setTid] = useState("");
    const [res, setRes] = useState({})

    const FindTeacherById = () => {
        const id = Number(tid);
        fetch(`http://localhost:8080/teacher/findbyid/${id}`)
            .then(response => response.json())
            .then(response => setRes(response))
    }

    return (
        <div>
            <div className="container">
                <div className="sub-container">
                    <h1>Find Teacher</h1>
                    <TextField
                        value={tid}
                        id="outlined-required"
                        label="Teacher ID"
                        onChange={(e) => setTid(e.target.value)}
                    />

                    <Button
                        variant="contained"
                        onClick={FindTeacherById}
                    >Find Teacher</Button>
                </div>
            </div>

           {
            Object.keys(res).length>0?
             <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">Teacher Id</TableCell>
                            <TableCell align="center">Teacher Name</TableCell>
                            <TableCell align="center">Teacher Age</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow>
                            <TableCell align="center">{res.teacherId}</TableCell>
                            <TableCell align="center">{res.teacherName}</TableCell>
                            <TableCell align="center">{res.teacherAge}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            :
            null
           }

        </div>
    )
}

export default TeacherById