import { useState } from "react"
import '../App.css'
import { useNavigate } from "react-router-dom";

export function Login(){
       
      const [form, setForm] = useState({
          username: "",
          password: "",
      })
      
      const navigate = useNavigate()

      const [submitted, setSubmitted] = useState(false)
  
      const handleChange = (e) =>{
          setForm({
              ...form,
              [e.target.name]: e.target.value
          })
      }
  
  
    //Login
      const handleSubmit = async (e) =>{
        e.preventDefault()
           try {
            const response = await fetch("http://localhost:3500/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });
            const data = await response.json();

            if (!response.ok){
                setMessage(data.message)
                return;
            }

            //save token
            localStorage.setItem("token", data.token)
            localStorage.setItem("username", form.username);

           console.log("Login successful!");

            navigate("/");

            
        }catch(err){
            console.log(err)
        }
      
    }

  
    return(
        <>

          <div className="signup">

        <form onSubmit={handleSubmit} noValidate className="wrapper">
        <h1>Login</h1>

            <div className="textfield">
            <label htmlFor="username">
            </label>
            <br/>

            <input id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            required 
            placeholder="Enter Username">

            </input>
            </div>
    
            <div className="textfield">
            <label htmlFor="email">
            </label>
            <br />
            </div>



            <div className="textfield">
            <label htmlFor="password">
            </label>

            <br />
            <input id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            placeholder="Enter Password"></input>
            </div>
            
           
            <br />
           <button type="Submit" class="button-1">
            Sign In
           </button>
        </form>

        </div>
        </>
    )
}