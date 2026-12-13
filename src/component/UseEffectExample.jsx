import { useEffect, useState } from "react";
import {AddCircle,RemoveCircle,ArrowCircleUp} from '@mui/icons-material';

const UseEffectExample = () =>{

    const [count,setCount] = useState(0);
    const [action,setAction] = useState(0);
    // useEffect(()=>{
    //     console.log("I am useEffect")
    // })

    // useEffect(()=>{
    //     console.log("I am useEffect")
    // },[]);

    useEffect(()=>{
        console.log("I am useEffect")
    },[count]);

    const Inc = () =>{
        setCount(count+1)
    }

    const Dec = () =>{
        setCount(count-1)
    }

    const updateAction=()=>{
        setAction(action+1)
        console.log(action);
    }

    return(
        <div>
            <h1>{count}</h1>
            <AddCircle
                onClick={Inc}
            />
            <RemoveCircle
                onClick={Dec}
            />

            <ArrowCircleUp
                onClick={updateAction}
            />

        </div>
    )
}

export default UseEffectExample;