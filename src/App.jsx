import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './landing_page/landing'
import Sigma from './pages/Sigma'
import Alpha from './pages/Alpha'
import Delta from './pages/Delta'
import Placement from './pages/Placement'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/sigma" element={<Sigma />} />
        <Route path="/alpha" element={<Alpha />} />
        <Route path="/delta" element={<Delta />} />
        <Route path="/placement" element={<Placement />} />
      </Routes>
    </Router>
  )
}

export default App
