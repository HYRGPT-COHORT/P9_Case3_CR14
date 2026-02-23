import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../context/AuthContext";
import { loginUser } from "../services/userService";
import { getProjectsByOwner } from "../services/projectService";

const LoginScreen = () => {
    const [form, setForm] = useState({});

    const [fieldErrors, setFieldErrors] = useState({});

    const [user, setUser] = useState(null);

    const [success, setSuccess] = useState(false);

    const [error, setError] = useState(false);

    const { ctxLogin, user: loggedInUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const isLoggedOut = loggedInUser === null;

    useEffect(
        () => {
            setForm({});
            setFieldErrors({});
            setUser(null);
            setSuccess(false);
            setError(false);
        }, [isLoggedOut]
    )

    const isFormValid = () => {
        return form.email && form.password;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const hasErrors = Object.values(fieldErrors).some(error => error);
        if (!hasErrors) {
            const result = await loginUser(form.email, form.password);
            if (result.success && result.user && result.userId) {
                ctxLogin(result.user);
                setUser(result.user);
                setSuccess(true);
                setError(false);
                const projects = await getProjectsByOwner(result.userId);
                if(result.role === 0 && projects && projects.length > 0)
                    navigate('/project-owner');
                else if(result.role === 0 && projects.length === 0)
                    navigate('/no-projects');
                else if(result.role === 1)
                    navigate('/assignee');
            }
            else {
                setUser(null);
                setSuccess(false);
                setError(true);
            }
        }
        else {
            setSuccess(false);
            setError(true);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value })
        setFieldErrors({ ...fieldErrors, [name]: '' })
    }

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = getFieldError(name, value);
        setFieldErrors({ ...fieldErrors, [name]: error })
    }

    const getFieldError = (name, value) => {
        switch (name) {
            case 'email':
                if (!value.trim())
                    return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value))
                    return 'Email is Invalid';
                break;
            case 'password':
                if (!value)
                    return 'Password is Required.';
                if (value.length < 6)
                    return 'Password must be at least 6 characters.';
                break;
            default:
                break;
        }
        return '';
    }


    return (
        <div style={{
            height: '100vh',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-5">
                        <div className="card shadow-lg" style={{
                            borderRadius: '16px',
                            border: 'none',
                            background: '#ffffff'
                        }}>
                            <div className="card-body" style={{ padding: '30px' }}>
                                <div className="text-center" style={{ marginBottom: '25px' }}>
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 16px',
                                        boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)'
                                    }}>
                                        <svg width="30" height="30" fill="white" viewBox="0 0 24 24">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                                        </svg>
                                    </div>
                                    <h2 className="fw-bold" style={{ color: '#2c3e50', fontSize: '24px', marginBottom: '6px' }}>Welcome Back</h2>
                                    <p style={{ color: '#7f8c8d', fontSize: '13px', margin: 0 }}>Sign in to continue to your account</p>
                                </div>
                            <form onSubmit={handleSubmit}>
                                {
                                    success && user && (
                                        <div className="alert alert-success alert-dismissible fade show" role="alert">
                                            <i className="bi bi-check-circle-fill me-2"></i>
                                            Logged in successfully!
                                        </div>
                                    )
                                }
                                {
                                    error && (
                                        <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                            <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                            Invalid credentials! Please try again.
                                        </div>
                                    )
                                }
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '18px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '100px', textAlign: 'left', margin: 0 }}>Email</label>
                                    <input 
                                        type='email' 
                                        className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                                        value={form.email || ''} 
                                        name='email' 
                                        onChange={handleChange} 
                                        placeholder="Enter your email"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                        onFocus={(e) => { e.target.style.borderColor = '#2c3e50'; e.target.style.backgroundColor = '#ffffff'; }}
                                        onBlur={(e) => { handleBlur(e); e.target.style.borderColor = '#dfe4ea'; e.target.style.backgroundColor = '#f8f9fa'; }}
                                    />
                                    {fieldErrors.email && <div className='invalid-feedback'>{fieldErrors.email}</div>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '18px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '100px', textAlign: 'left', margin: 0 }}>Password</label>
                                    <input 
                                        type='password' 
                                        className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                                        value={form.password || ''} 
                                        name='password' 
                                        onChange={handleChange} 
                                        placeholder="Enter your password"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                        onFocus={(e) => { e.target.style.borderColor = '#2c3e50'; e.target.style.backgroundColor = '#ffffff'; }}
                                        onBlur={(e) => { handleBlur(e); e.target.style.borderColor = '#dfe4ea'; e.target.style.backgroundColor = '#f8f9fa'; }}
                                    />
                                    {fieldErrors.password && <div className='invalid-feedback'>{fieldErrors.password}</div>}
                                </div>
                                <button 
                                    type="submit" 
                                    className='btn w-100'
                                    disabled={!isFormValid()}
                                    style={{
                                        background: isFormValid() ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' : '#95a5a6',
                                        border: 'none',
                                        padding: '12px',
                                        borderRadius: '8px',
                                        fontSize: '15px',
                                        fontWeight: '600',
                                        color: 'white',
                                        boxShadow: '0 4px 12px rgba(44, 62, 80, 0.3)',
                                        transition: 'all 0.3s ease',
                                        marginTop: '8px',
                                        cursor: isFormValid() ? 'pointer' : 'not-allowed',
                                        opacity: isFormValid() ? 1 : 0.6
                                    }}
                                    onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 16px rgba(44, 62, 80, 0.4)'; }}
                                    onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.3)'; }}
                                >
                                    Login
                                </button>
                                <div className="text-center mt-4">
                                    <small style={{ color: '#7f8c8d', fontSize: '13px' }}>
                                        Don't have an account? <a href="/sign-up" style={{ color: '#2c3e50', textDecoration: 'none', fontWeight: '600' }}>Sign up</a>
                                    </small>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    )
}

export default LoginScreen