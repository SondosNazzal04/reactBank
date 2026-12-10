import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import { Home } from './Home'
import { About } from './About'
import { Contact } from './Contact'

function App() {

  return (
	<>
      <nav>
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link> | {" "}
        <Link to="/contact">Contact</Link>
      </nav>

	<Routes>
		<Route path='/' element={<Home/>}/>
		<Route path='/about' element={<About/>}/>
		<Route path='/contact' element={<Contact/>}/>
		<Route path="*" element={<h1>404 - Not Found</h1>} />
	</Routes>
	</>

  )
}

export default App
