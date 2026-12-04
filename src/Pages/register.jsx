import { useState } from "react"
import '../App.css'

export function Register(){
        
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: ""
    })
    
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }


    return(
        <div className="signup">

        <form onSubmit={setSubmitted} noValidate className="wrapper">
        <h1>Register</h1>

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

            <input id="email"
            name="email"
            type="text"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter Email">

            </input>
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
            
            <div className="textfield">
            
            <label htmlFor="confirm_password">
            </label>
            <br/>
            <input id="confirm_password"
            name="confirm_password"
            type="password"
            value={form.confirm_password}
            onChange={handleChange}
            required
            placeholder="Confrm Password"></input>

            </div>
            <br />
           <button type="Submit" class="button-1">
            Sign Up
           </button>
        </form>

        </div>
    )
}