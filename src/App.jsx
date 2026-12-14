import './App.css'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './Pages/home'
import { Search } from './Pages/search'
import { Layout } from './Layout'
import { Register } from './Pages/register'
import { Login } from './Pages/login'
import { Protected } from './Components/Protected'
import MovieDetails from './Pages/MovieDetails'
function App() {

  return (
    
    <Router>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />

        <Route element={<Protected />}>
        <Route path="/search" element={<Search/>} />
        <Route path="/user/:id" element={<MovieDetails />} />

        </Route>

        </Route>
      

      </Routes>
    </Router>
    
  )
}

export default App
