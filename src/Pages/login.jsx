import { useState } from "react"
import '../App.css'

export function Login(){
       
      const [form, setForm] = useState({
          username: "",
          password: "",
      })
      
      const [submitted, setSubmitted] = useState(false)
  
      const handleChange = (e) =>{
          setForm({
              ...form,
              [e.target.name]: e.target.value
          })
      }
  
  
  
    return(
        <>

          <div className="signup">

        <form onSubmit={setSubmitted} noValidate className="wrapper">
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