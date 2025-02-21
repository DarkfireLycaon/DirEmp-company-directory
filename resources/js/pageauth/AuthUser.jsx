import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthUser = () => {
    const navigate = useNavigate();

    const getToken = () => sessionStorage.getItem("token") || null;
    const getUser = () => JSON.parse(sessionStorage.getItem("user")) || null;
    const getRol = () => sessionStorage.getItem("rol") || null;

    const [token, setToken] = useState(getToken());
    const [user, setUser] = useState(getUser());
    const [rol, setRol] = useState(getRol());

    const saveToken = (user, token, rol) => {
        sessionStorage.setItem("user", JSON.stringify(user));
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("rol", rol);

        setUser(user);
        setToken(token);
        setRol(rol);

        navigate(rol === 'admin' ? '/admin' : '/client');
    };

    const getLogout = () => {
        sessionStorage.clear();
        setUser(null);
        setToken(null);
        setRol(null);
        navigate('/');
    };

    return {
        setToken:saveToken,
        user,
        token,
        rol,
        getToken,
        getRol,
        getUser,
        getLogout,
    };
};

export default AuthUser;