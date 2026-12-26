const DisplayTeacherComponent = ({teacher}) =>{



    return(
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
    )
}

export default DisplayTeacherComponent;