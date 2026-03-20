import { useState } from "react"

function Random(){
    var [number,setumber] = useState(null)
    function generatenumber(){
        var equal = Math.floor(Math.random()*100) +1
        setumber(equal)
    }
    return(
        <div style={{textAlign:"center"}}>
            <h1>Generate the number 1-100</h1>
            <h1>{number === null?"NO number added yet" : number}</h1>
            <button onClick={generatenumber}>Random Number</button>
        </div>
    )
}
export default Random
