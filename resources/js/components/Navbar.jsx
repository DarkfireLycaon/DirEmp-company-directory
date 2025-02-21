import React from 'react';
import AuthUser from '../pageauth/AuthUser';   // Asegúrate de usar el hook aquí
import Config from '../Config';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 

const Navbar = () => {
    const { getRol, getLogout, getToken, user } = AuthUser();  // Llamamos al hook aquí
    const logoutUser = () => {
        Config.getLogout('/logout').then(response => {
            getLogout();
        }).catch(error => {
            console.error(error);
        });
    };

    const renderLinks = () => {
        if (getToken()) {
            return (
                <>
                    <li className="nav-item me-3">
                        <a className="nav-link text-primary" href={`/${getRol()}`}>Manage | {user.name}</a>
                    </li>
                    <li className="nav-item me-3">
                        <a className="nav-link text-primary" href="/" onClick={(e) => { e.preventDefault(); logoutUser(); }}>Logout</a>
                    </li>
                </>
            );
        } else {
            return (
                <>
                    <li className="nav-item me-3">
                        <a className="nav-link text-primary" href="/login">Login</a>
                    </li>
                </>
            );
        }
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm ">
            <div className="container">
                <a className="navbar-brand" href="/"><img src={`/img/diremp.png`} alt="Logo" className="w-50" /></a>
                {/* Button for mobile view (Hamburger) */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links and navigation */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto ">
                        <li className="nav-item active me-3">
                            <a className="nav-link text-primary" href="/">Home</a>
                        </li>
                        <li className="nav-item me-3">
                            <a className="nav-link text-primary" href="/categories">Categories</a>
                        </li>
                        {renderLinks()}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
