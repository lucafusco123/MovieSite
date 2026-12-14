import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import '../App.css'

export default function MovieDetails(){
    //get parameters from movie id
    const {id} = useParams();
    
    const [movie, setMovie] = useState(null)

    //get certain movie
      useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(response => response.json())
            .then(data => setMovie(data));
    }, [id]);
  

    if (!movie) {
        return <p>Loading Movie</p>;
    }
    
    return(
        <div>
            <h1>{movie.name}</h1>
            <p>User ID: {movie.id}</p>
            <p>Email: {movie.email}</p>
            <p>Username: {movie.username}</p>
            <p>Phone: {movie.phone}</p>
            <p>Website: {movie.website}</p>
        </div>
    )
}