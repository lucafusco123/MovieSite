import DarkModeToggle from "../Components/DarkModeToggle"
import '../App.css'
import '../Components/DarkModeToggle.css'
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import image from "../assets/movie.jpg"
import image2 from "../assets/image2.jpg"
import image3 from "../assets/image3.jpg"

export function Home(){

  const images = [image, image2, image3]
  //image carosuel
  const [index, setIndex] = useState(0)

 
useEffect(() => {
    const interval = setInterval(() => {
        setIndex(index => {
            if (index === images.length - 1) {
                return 0;
            }
            return index + 1;
        });
    }, 5000);

    return () => clearInterval(interval);
}, []);


  const [isDarkMode, setDarkMode] = useState(localStorage.getItem('isDarkMode') === 'true')

  useEffect(() =>{
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode)
  }, [isDarkMode])

    return(
        <>
    <DarkModeToggle isDarkMode={isDarkMode} setDarkMode={setDarkMode} />
  <div className="homepage">

    <div className="movietext">
        <h1>Discover Your Next Favourite Movie.</h1>
        <p>Search movies. Discover Movies. Check out reviews. Find your next movie to binge.</p>

        <Link to="/search">
            <button className="button-1">Discover all Movies</button>
        </Link>
    </div>

    <img className="intro" src={images[index]} />

</div>

    
        </>
    )
}