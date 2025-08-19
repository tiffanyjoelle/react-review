import { useState } from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'


function Home() {
  

  return (
    <>
      <h1>Welcome to Cozy Cafe</h1>
      <p>Browse our hot coffees!</p>
      <Button as={Link} to='/menu'>Go to Menu</Button>
    </>
  )
}

export default Home
