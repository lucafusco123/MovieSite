import { Link } from "react-router-dom"
export function Navbar(){
    return(
    <div className="navbar">
    <Link to="/">
    <button class="button-1" role="button">Home</button>
    </Link>
    <Link to="/search">
    <button class="button-1" role="button">Search</button>
    </Link>

     <Link to="/login">
    <button class="button-1" role="button">Login</button>
    </Link>

     <Link to="/register">
    <button class="button-1" role="button">Register</button>
    </Link>

    </div>
    )
}