import DarkModeToggle from "../Components/DarkModeToggle"
import '../App.css'
import '../Components/DarkModeToggle.css'
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import image from "../assets/movie.jpg"

export function Home(){

  const [isDarkMode, setDarkMode] = useState(localStorage.getItem('isDarkMode') === 'true')

  useEffect(() =>{
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode)
  }, [isDarkMode])

    return(
        <>
    <DarkModeToggle isDarkMode={isDarkMode} setDarkMode={setDarkMode} />

      <div className="homepage">
      <img src={image} width="1500px" height="900px" />

      <h1>Discover Your Next Favourite Movie.</h1>
        <p>Search movies. Discover Movies. Check out reviews. Find your next movie to binge.</p>
        <br />
        <br />
    <Link to="/search">
    <button class="button-1" role="button">Discover all Movies</button>
    </Link>      </div>
    
        </>
    )
}