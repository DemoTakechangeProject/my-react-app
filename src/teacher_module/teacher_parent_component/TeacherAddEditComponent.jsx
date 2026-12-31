import { useState } from "react"
import TextFieldComponent from "../teacher_component/TextFieldCompoent"
import TitleComponent from "../teacher_component/TitleComponent"

const TeacherAddEditComponent=()=>{
    const [tid,setTid] = useState("");
    const [tname,setName] = useState("");
    const [tage,setAge] = useState("");

    return(
        <div>
            <TitleComponent
                title={"Add Teacher"}
            />
            <TextFieldComponent
                label={"Teacher Id :"}
                field_label={"teacher id"}
                value={tid}
                onChange={(event)=>setTid(event.target.value)}
            />
            <TextFieldComponent
                label={"Teacher Name :"}
                field_label={"teacher name"}
                value={tname}
                onChange={(event)=>setName(event.target.value)}
            />
            <TextFieldComponent
                label={"Teacher Age :"}
                field_label={"teacher age"}
                value={tage}
                onChange={(event)=>setAge(event.target.value)}
            />

        </div>
    )
}

export default TeacherAddEditComponent