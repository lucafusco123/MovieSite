import DarkModeToggle from "../Components/DarkModeToggle"
import '../App.css'
import '../Components/DarkModeToggle.css'
import { useState, useEffect } from "react"


export function Home(){

  const [isDarkMode, setDarkMode] = useState(localStorage.getItem('isDarkMode') === 'true')

  useEffect(() =>{
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode)
  }, [isDarkMode])

    return(
        <>
    <DarkModeToggle isDarkMode={isDarkMode} setDarkMode={setDarkMode} />

        <h1>Home Page</h1>

        </>
    )
}