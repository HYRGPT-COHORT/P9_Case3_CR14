import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
    const { isLoggedIn, user, ctxLogout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        ctxLogout();
        navigate('/');
    }

    return (
        <nav style={{
            background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
            padding: '15px 30px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div>
                {isLoggedIn && user && user.role === 0 && (
                    <Link to="/project-owner" style={{ textDecoration: 'none' }}>
                        <span style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                            Issue Tracking System
                        </span>
                    </Link>
                )}
                {isLoggedIn && user && user.role === 1 && (
                    <Link to="/assignee" style={{ textDecoration: 'none' }}>
                        <span style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                            Issue Tracking System
                        </span>
                    </Link>
                )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {isLoggedIn && user && (
                    <>
                        <span style={{ color: 'white', fontSize: '14px' }}>
                            {"Hello, " + user.name || user.email}
                        </span>
                        <button 
                            onClick={handleLogout}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                border: 'none',
                                color: 'white',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: '500'
                            }}
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    )
}

export default NavBar