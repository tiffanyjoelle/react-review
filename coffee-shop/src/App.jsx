import { useEffect, useState } from 'react'
import NavbarBar from './components/NavbarBar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import { Route, Routes } from 'react-router-dom'
import CoffeeDetail from './pages/CoffeeDetail'


function App() {
  const [coffees, setCoffees] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://api.sampleapis.com/coffee/hot')
        const data = await response.json()
        setCoffees(data.slice(0, 12))
        console.log(coffees)
      } catch (error) {
        setErr(error.message)
      }
    }
    fetchData()
    setLoading(false)
  }, [])

  return (
    <>
      <NavbarBar />
      <div className='container'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu coffees={coffees} />}/>
          <Route path='/menu/:id' element={<CoffeeDetail coffees={coffees} loading={loading}/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
