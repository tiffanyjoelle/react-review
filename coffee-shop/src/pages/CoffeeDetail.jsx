import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'


export default function CoffeeDetail({ coffees, loading }) {
  const { id } = useParams()
  const idNum = Number(id)
  const coffee = coffees.find((c) => c.id === idNum) || null

  return (
    <>
      <Link to="/menu">← Back to menu</Link><br/>
      {loading && <p>Loading…</p>}
      {!loading && !coffee && <p>Not found.</p>}
      {coffee && (
        <>
          {coffee.image && (
            <img
              src={coffee.image}
              alt={coffee.title}
              className="rounded"
              style={{ maxWidth: 260 }}
            />
          )}
          <h2>{coffee.title}</h2>
          <div>
            {Array.isArray(coffee.ingredients) &&
              coffee.ingredients.map((ing) => (
                <span key={ing} className="badge bg-secondary me-1">{ing}</span>
              ))}
          </div>
          <p>{coffee.description || 'A delightful cup to brighten your day.'}</p>
        </>
      )}
    </>
  )
}


