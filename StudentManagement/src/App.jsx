import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Add from "./pages/Add";
import View from "./pages/View";
import "./App.css"

function App() {


  return (
    <>

    
      <BrowserRouter>
        <section className='navbar'>
          <nav>
            <Link  className='navtext' to="/">Home🏠</Link>
            
            <h3>Student Management</h3>
            
          </nav>
        </section>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Add />} />
          <Route path="/view" element={<View />} />

        </Routes>
      </BrowserRouter>

     <footer className="foot">
      <p>© 2026 Student Management System | Kevin</p>
     </footer>
      
    </>
  )
}

export default App
