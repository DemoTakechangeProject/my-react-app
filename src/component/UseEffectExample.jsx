// import { useEffect, useState } from "react";
// import {AddCircle,RemoveCircle,ArrowCircleUp} from '@mui/icons-material';

// const UseEffectExample = () =>{

//     const [count,setCount] = useState(0);
//     const [action,setAction] = useState(0);
//     // useEffect(()=>{
//     //     console.log("I am useEffect")
//     // })

//     // useEffect(()=>{
//     //     console.log("I am useEffect")
//     // },[]);

//     useEffect(()=>{
//         console.log("I am useEffect")
//     },[count]);

//     const Inc = () =>{
//         setCount(count+1)
//     }

//     const Dec = () =>{
//         setCount(count-1)
//     }

//     const updateAction=()=>{
//         setAction(action+1)
//         console.log(action);
//     }

//     return(
//         <div>
//             <h1>{count}</h1>
//             <AddCircle
//                 onClick={Inc}
//             />
//             <RemoveCircle
//                 onClick={Dec}
//             />

//             <ArrowCircleUp
//                 onClick={updateAction}
//             />

//         </div>
//     )
// }

// export default UseEffectExample;

import { useEffect, useState } from "react";
import "../style/UseEffectExample.css"

const UseEffectExample = () => {

    const [product, setProduct] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then(response => setProduct(response))
    }, []);

    const displayProduct=(prod)=>{
        // console.log('====================================');
        // console.log(prod);
        // console.log('====================================');
        alert(prod.title)
    }

    return (
        <div className="container">
            {
                product.map((item) => (
                    <div className="container">
                        <div className="product-card">
                        <div className="card-header">
                            <span className="category">{item.category}</span>
                            <button className="wishlist">♡</button>
                        </div>

                        <div className="image-container">
                            <img src={item.image} alt={item.title} />
                        </div>

                        <div className="card-content">
                            <h3>{item.title}</h3>

                            <p className="description">
                                {item.description}
                            </p>

                            <div className="rating">
                                <span className="star">★</span>
                                <strong>{item.rating.rate}</strong>
                                <span className="reviews">
                                    ({item.rating.count} reviews)
                                </span>
                            </div>

                            <div className="card-footer">
                                <h2>${item.price.toFixed(2)}</h2>
                                <button 
                                onClick={()=>displayProduct(item)}
                                className="cart-button">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                    </div>
                ))
            }
        </div>
    )
}

export default UseEffectExample;