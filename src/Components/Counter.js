import { useEffect, useState } from "react"

var Counter=()=>{
    const [count, setCount] = useState(0)
    const [textP, setTextP] = useState('')

    var decrement=()=> count > 0 && setCount(count-1)
    // Mount
    useEffect(()=>{
        document.title = "HI"
    },[])
    //Update
    // useEffect(()=>{
    //     console.log("Update")
    // })
    var setDoc =()=> document.title = count
    useEffect(()=>{
       
          count > 0 && setDoc()
        
        
    },[count])
    // Unmount
    useEffect(()=>{
        return ()=> document.title = "Bye"
    })
    return(
        <div>
            <h2>Counter Component</h2>
            <button onClick={decrement}>-</button>
            <span>{count}</span>
            <button onClick={()=> setCount(count+1)}>+</button>

            <br/>
            <br/>

            <input type="text" onChange={(e)=> setTextP(e.target.value)}/>
            <h2>{textP}</h2>
        </div>
    )
}

export default Counter