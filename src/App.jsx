import { Container } from 'react-bootstrap'
import './App.css'
import Header from './components/Header'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Offerte from './pages/Offerte'
import Preferiti from './pages/Preferiti'

function App() {
  

  return (
    <>
     <Header/>
     <Container>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/offerte/:nomeAzienda' element={<Offerte/>}/>
        <Route path='/preferiti' element={<Preferiti/>}/>
      </Routes>
     </Container>
    </>
  )
}

export default App
