// import {useEffect,useState} from "react"
// import { Paper,TableContainer,Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material"
// const DisplayTeacher=()=>{

//     const [all_teacher,setAll_teacher] = useState([]);

//     useEffect(()=>{
//         fetch("http://localhost:8080/teacher/all")
//         .then(response=>response.json())
//         .then(data=>setAll_teacher(data))
//     },[])

//     return(
//         <TableContainer component={Paper}>
//             <Table>

//                 {/* Table heading */}
// <TableHead>
//     <TableRow>
//          <TableCell align="center">Teacher Id</TableCell>
//          <TableCell align="center">Teacher Name</TableCell>
//          <TableCell align="center">Teacher Age</TableCell>
//     </TableRow>
// </TableHead>

//                 {/* Table Body */}
//                 <TableBody>
//                    {all_teacher.map((teacher)=>(
//                      <TableRow hover>
//                         <TableCell align="center">{teacher.teacherId}</TableCell>
//                         <TableCell align="center">{teacher.teacherName}</TableCell>
//                         <TableCell align="center">{teacher.teacherAge}</TableCell>
//                     </TableRow>
//                    ))}
//                 </TableBody>

//             </Table>
//         </TableContainer>
//     )
// }

// export default DisplayTeacher;

// //  {
// //         "teacherId": 104,
// //         "teacherName": "Rajeshwari",
// //         "teacherAge": 22
// //     },

import { useEffect, useState } from "react"
import { Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material"
import DeleteIcon from '@mui/icons-material/Delete';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import UpdateTeacher from "./UpdateTeacher";

const DisplayTeacher = () => {

    const [all_teacher, setAll_teacher] = useState([]);
    const [teacher,setTeacher] = useState({});

    useEffect(() => {
        fetch("http://localhost:8080/teacher/all")
            .then(response => response.json())
            .then(data => setAll_teacher(data))
    }, [all_teacher])

    const deleteTeacher = (tid) => {
        const teacher_id = Number(tid);

        fetch(`http://localhost:8080/teacher/delete/${teacher_id}`,{
            method:"DELETE"
        })
        .then(response=>response.text())
        .then(response=>alert(response))
    }

    const updateTeacher=(teacher={})=>{
       setTeacher(teacher);
       console.log('====================================');
       console.log("teacher:",teacher);
       console.log('====================================');
    }

    return (
        <div>
        {
            Object.keys(teacher).length==0?
        // Table View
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
                    {all_teacher.map((teacher) => (
                        <TableRow
                            key={teacher.teacherId}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell align="center">{teacher.teacherId}</TableCell>
                            <TableCell align="center">{teacher.teacherName}</TableCell>
                            <TableCell align="center">{teacher.teacherAge}</TableCell>
                            <TableCell align="center"><DeleteIcon onClick={() => deleteTeacher(teacher.teacherId)} /></TableCell>
                            <TableCell align="center"><EditSquareIcon onClick={() => updateTeacher(teacher)} /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        :
        // Update View
        <UpdateTeacher teacherData={teacher}/>
        }
        </div>
    )
}

export default DisplayTeacher;
