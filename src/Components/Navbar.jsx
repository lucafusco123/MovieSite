import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
export function Navbar(){

    const token = localStorage.getItem("token")
    const user = (localStorage.getItem("username"))


    const navigate = useNavigate()
    //handle logout
    const logout = () =>{
        localStorage.removeItem("token")
        localStorage.removeItem("username")

        navigate("/")
    }

    return (
        <div className="navbar">
      {token ? (
                <>
                    <span className="username">
                        Welcome, {user}!
                    </span>

                    <button className="button-1" onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <Link to="/login">
                        <button className="button-1" role="button">
                            Login
                        </button>
                    </Link>
                    <Link to="/register">
                        <button className="button-1" role="button">
                            Register
                        </button>
                    </Link>
                </>
            )}

            <Link to="/">
                <button className="button-1" role="button">
                    Home
                </button>
            </Link>
        </div>
    );
}
