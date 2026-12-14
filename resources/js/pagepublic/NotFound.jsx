import React from 'react'
import { Link } from 'react-router-dom'
const NotFound = () => {
  return (
    <section className='de-section'>
      <div className="container">
        <div className="de-empty">
          <div className="de-empty-icon">🧭</div>
          <h1>Ups! Not Found</h1>
          <p className="mb-4">The page you are looking for does not exist.</p>
          <Link to={'/'} className='btn btn-primary'>Back home</Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
