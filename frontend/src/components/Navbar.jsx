import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) return null;

    return (
        <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
            <h1 className="text-xl font-bold">Complaint System</h1>
            <div>
                <span className="mr-4">Welcome, {user.name}</span>
                <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
