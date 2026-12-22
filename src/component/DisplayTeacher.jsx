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
const DisplayTeacher = () => {

    const [all_teacher, setAll_teacher] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/teacher/all")
            .then(response => response.json())
            .then(data => setAll_teacher(data))
    }, [])

    return (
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
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default DisplayTeacher;
