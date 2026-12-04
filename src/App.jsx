import './App.css'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './Pages/home'
import { Search } from './Pages/search'
import { Layout } from './Layout'
import { Register } from './Pages/register'
import { Login } from './Pages/login'
function App() {

  return (
    
    <Router>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<Search/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />

        </Route>
      

      </Routes>
    </Router>
    
  )
}

export default App
