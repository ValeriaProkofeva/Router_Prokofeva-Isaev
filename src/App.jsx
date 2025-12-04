import './App.css'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import HomePage from './components/pages/HomePage/HomePage'
import CreditPage from './components/pages/HomePage/CreditPage'


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/Credit" element={<CreditPage />}></Route>
      </Routes>
    </>
  )
}

export default App
