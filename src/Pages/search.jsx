import DarkModeToggle from "../Components/DarkModeToggle"
import '../App.css'
import '../Components/DarkModeToggle.css'
import { useState, useEffect } from "react"
import { SearchBar } from "../Components/SearchBar"
import { SearchResultsList


 } from "../Components/SearchResultsList"
export function Search(){
  const [isDarkMode, setDarkMode] = useState(localStorage.getItem('isDarkMode') === 'true')

  const [results, setResults] = useState([]);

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
            <h1>Search Movie</h1>
    <div className="search-bar-container">
    <SearchBar setResults={setResults} />
    <SearchResultsList results={results}/>        
    </div>
   

    </> 
  )
}