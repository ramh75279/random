import { useState } from "react"

function Random(){
    var [Random,setumber] = useState(0)
    function number(){
        var equal = Math.floor(Math.random()*10) +1
        setumber(equal)
    }
    return(
        <div>
            <h1>{Random}</h1>
            <button onClick={number}>Random Number</button>
        </div>
    )
}
export default Random