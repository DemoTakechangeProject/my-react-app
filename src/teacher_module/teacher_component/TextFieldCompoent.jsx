import { TextField } from "@mui/material"
import LabelComponent from "./LabelComponent"
import "../style/teacher.css"

const TextFieldComponent = (props) => {
    return (
        <div className="Text_field_container">

            <LabelComponent label={props.label}/>

            <TextField
                id="outlined-basic"
                variant="outlined"
                value={props.value}
                label={props.field_label}
                onChange={props.onChange}
            />
        </div>
    )
}

export default TextFieldComponent