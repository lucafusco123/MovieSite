import DarkModeToggle from "../Components/DarkModeToggle"
import '../App.css'
import '../Components/DarkModeToggle.css'
import { useState, useEffect } from "react"

export function Search(){
  const [isDarkMode, setDarkMode] = useState(localStorage.getItem('isDarkMode') === 'true')

  useEffect(() =>{
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode)
  }, [isDarkMode])



     
    const [text, setText] = useState("")
    

    function handleEvent(e){
        setText(e.target.value)
        console.log("The text has just changed!")
        

    }



  return (
    <>
    <DarkModeToggle isDarkMode={isDarkMode} setDarkMode={setDarkMode} />
            <h1>Search Page</h1>
    
    <input onChange={(e) => handleEvent(e)} placeholder="Enter Movie"/>
        
        <p>{text}</p>

    </> 
  )
}