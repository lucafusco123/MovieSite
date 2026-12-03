import { useState } from "react"

export function Textbox(){
    
    const [text, setText] = useState("")
    

    function handleEvent(e){
        setText(e.target.value)
        console.log("The text has just changed!")
        

    }


    return(
        <>
        <input onChange={(e) => handleEvent(e)} />
        
        <p>{text}</p>
        </>
    )
}