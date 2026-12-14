import React from 'react'

const Footer = () => {
  return (
    <footer className="de-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <a className="de-brand text-white" href="/"><span className="de-brand-mark">D</span><span>Dir<em>Emp</em></span></a>
            <p className="mt-3 mb-0">Company directory: find brands and businesses by category and contact them directly.</p>
          </div>
          <div className="col-md-3">
            <h5>Explore</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="/">Home</a></li>
              <li><a href="/categories">Categories</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Account</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="/login">Login</a></li>
              <li><a href="/register">Register</a></li>
            </ul>
          </div>
        </div>
        <div className="de-footer-bottom d-flex flex-wrap justify-content-between gap-2">
          <span>&copy; {new Date().getFullYear()} DirEmp Company. All Rights Reserved.</span>
          <span>Built with Laravel + React</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
