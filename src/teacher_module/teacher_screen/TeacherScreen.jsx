import "../style/teacher.css"
import TeacherAddEditComponent from "../teacher_parent_component/TeacherAddEditComponent"

const TeacherScreen = () =>{
    return(
        <div className="container">
            <div className="add_container">
                <TeacherAddEditComponent/>
            </div>
            <div className="table_container">

            </div>
        </div>
    )
}

export default TeacherScreen