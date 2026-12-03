import './App.css'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './Pages/home'
import { Search } from './Pages/search'
import { Layout } from './Layout'

function App() {

  return (
    
    <Router>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<Search/>} />
        </Route>
      

      </Routes>
    </Router>
    
  )
}

export default App
