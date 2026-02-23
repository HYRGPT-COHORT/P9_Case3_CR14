import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/userService';

const SignUpScreen = () => {
    const [ form, setForm ] = useState({});

    const [ fieldErrors, setFieldErrors ] = useState({});

    const [ success, setSuccess ] = useState(false);

    const [ error, setError ] = useState(false);

    const [ errorMessage, setErrorMessage ] = useState('');

    const [ avatars, setAvatars ] = useState([]);

    const [ selectedAvatar, setSelectedAvatar ] = useState('');

    const navigate = useNavigate();

    // Generate random avatars on component mount
    useEffect(() => {
        const generateAvatars = () => {
            const generatedAvatars = [];
            for (let i = 0; i < 5; i++) {
                const seed = Math.random().toString(36).substring(7);
                console.log(seed);
                generatedAvatars.push({
                    id: i,
                    url: `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}`
                });
            }
            setAvatars(generatedAvatars);
        };
        generateAvatars();
    }, []);

    const isFormValid = () => {
        return form.email && form.name && form.password && form.confirmPassword && 
               form.role && form.password === form.confirmPassword;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const hasErrors = Object.values(fieldErrors).some(error => error);
        if (!hasErrors) {
            // Convert role to number: PROJECT_OWNER = 0, ASSIGNEE = 1
            const roleValue = form.role === 'PROJECT_OWNER' ? 0 : 1;
            
            const result = await registerUser(
                form.email,
                form.name,
                form.password,
                roleValue,
                selectedAvatar || ''
            );

            if (result.success) {
                setSuccess(true);
                setError(false);
                setErrorMessage('');
                // Redirect to login after 2 seconds
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                setSuccess(false);
                setError(true);
                setErrorMessage(result.message || 'Registration failed! Please try again.');
            }
        } else {
            setSuccess(false);
            setError(true);
            setErrorMessage('Please fix the errors in the form.');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setFieldErrors({ ...fieldErrors, [name]: '' });
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = getFieldError(name, value);
        setFieldErrors({ ...fieldErrors, [name]: error });
    };

    const getFieldError = (name, value) => {
        switch (name) {
            case 'name':
                if (!value.trim())
                    return 'Name is required';
                if (value.trim().length < 2)
                    return 'Name must be at least 2 characters';
                break;
            case 'email':
                if (!value.trim())
                    return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value))
                    return 'Email is Invalid';
                break;
            case 'password':
                if (!value)
                    return 'Password is required';
                if (value.length < 6)
                    return 'Password must be at least 6 characters';
                break;
            case 'confirmPassword':
                if (!value)
                    return 'Please confirm your password';
                if (value !== form.password)
                    return 'Passwords do not match';
                break;
            case 'role':
                if (!value)
                    return 'Role is required';
                break;
            default:
                break;
        }
        return '';
    };

    const handleAvatarSelect = (avatarUrl) => {
        setSelectedAvatar(avatarUrl);
    };

    return (
        <div style={{
            height: '100vh',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '15px'
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-10 col-lg-8">
                        <div className="card shadow-lg" style={{
                            borderRadius: '16px',
                            border: 'none',
                            background: '#ffffff',
                            maxHeight: '95vh',
                            overflowY: 'auto'
                        }}>
                            <div className="card-body" style={{ padding: '25px' }}>
                                <div className="text-center" style={{ marginBottom: '20px' }}>
                                    <div style={{
                                        width: '55px',
                                        height: '55px',
                                        background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 12px',
                                        boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)'
                                    }}>
                                        <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                                        </svg>
                                    </div>
                                    <h2 className="fw-bold" style={{ color: '#2c3e50', fontSize: '22px', marginBottom: '6px' }}>Create Account</h2>
                                    <p style={{ color: '#7f8c8d', fontSize: '12px', margin: 0 }}>Join us and start managing your projects</p>
                                </div>
                            <form onSubmit={handleSubmit}>
                                {
                                    success && (
                                        <div className="alert alert-success alert-dismissible fade show" role="alert">
                                            <i className="bi bi-check-circle-fill me-2"></i>
                                            Account created successfully! Redirecting to login...
                                        </div>
                                    )
                                }
                                {
                                    error && (
                                        <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                            <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                            {errorMessage}
                                        </div>
                                    )
                                }
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '150px', textAlign: 'left', margin: 0 }}>Full Name</label>
                                    <input
                                        type='text'
                                        className={`form-control ${fieldErrors.name ? 'is-invalid' : ''}`}
                                        value={form.name || ''}
                                        name='name'
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Enter your full name"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                    />
                                    {fieldErrors.name && <div className='invalid-feedback'>{fieldErrors.name}</div>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '150px', textAlign: 'left', margin: 0 }}>Email Address</label>
                                    <input
                                        type='email'
                                        className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                                        value={form.email || ''}
                                        name='email'
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Enter your email"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                    />
                                    {fieldErrors.email && <div className='invalid-feedback'>{fieldErrors.email}</div>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '150px', textAlign: 'left', margin: 0 }}>Select Role</label>
                                    <select
                                        className={`form-select ${fieldErrors.role ? 'is-invalid' : ''}`}
                                        value={form.role || ''}
                                        name='role'
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                    >
                                        <option value="">Choose your role</option>
                                        <option value="PROJECT_OWNER">Project Owner</option>
                                        <option value="ASSIGNEE">Assignee</option>
                                    </select>
                                    {fieldErrors.role && <div className='invalid-feedback'>{fieldErrors.role}</div>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '150px', textAlign: 'left', margin: 0 }}>Password</label>
                                    <input
                                        type='password'
                                        className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                                        value={form.password || ''}
                                        name='password'
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Enter your password"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                    />
                                    {fieldErrors.password && <div className='invalid-feedback'>{fieldErrors.password}</div>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                                    <label className='fw-semibold' style={{ color: '#2c3e50', fontSize: '14px', minWidth: '150px', textAlign: 'left', margin: 0 }}>Confirm Password</label>
                                    <input
                                        type='password'
                                        className={`form-control ${fieldErrors.confirmPassword ? 'is-invalid' : ''}`}
                                        value={form.confirmPassword || ''}
                                        name='confirmPassword'
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Confirm your password"
                                        style={{
                                            padding: '8px 12px',
                                            border: '1.5px solid #dfe4ea',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            backgroundColor: '#f8f9fa',
                                            flex: 1
                                        }}
                                    />
                                    {fieldErrors.confirmPassword && <div className='invalid-feedback'>{fieldErrors.confirmPassword}</div>}
                                </div>
                                <div style={{ marginBottom: '16px' }}>
                                    <label className='form-label fw-semibold d-block text-center' style={{ color: '#2c3e50', fontSize: '12px', marginBottom: '10px' }}>Select Profile Avatar (Optional)</label>
                                    <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
                                        {avatars.map((avatar) => (
                                            <div 
                                                key={avatar.id}
                                                onClick={() => handleAvatarSelect(avatar.url)}
                                                className={`avatar-option ${selectedAvatar === avatar.url ? 'selected' : ''}`}
                                                style={{
                                                    cursor: 'pointer',
                                                    border: selectedAvatar === avatar.url ? '3px solid #2c3e50' : '2px solid #dfe4ea',
                                                    borderRadius: '50%',
                                                    padding: '3px',
                                                    transition: 'all 0.3s ease',
                                                    width: '55px',
                                                    height: '55px',
                                                    boxShadow: selectedAvatar === avatar.url ? '0 4px 12px rgba(44, 62, 80, 0.3)' : 'none',
                                                    transform: selectedAvatar === avatar.url ? 'scale(1.05)' : 'scale(1)',
                                                    flex: '0 0 auto',
                                                    backgroundColor: '#ffffff'
                                                }}
                                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.2)'; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.transform = selectedAvatar === avatar.url ? 'scale(1.05)' : 'scale(1)'; e.currentTarget.style.boxShadow = selectedAvatar === avatar.url ? '0 4px 12px rgba(44, 62, 80, 0.3)' : 'none'; }}
                                            >
                                                <img 
                                                    src={avatar.url} 
                                                    alt={`Avatar ${avatar.id + 1}`}
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        borderRadius: '50%',
                                                        display: 'block'
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <button 
                                    type="submit" 
                                    className='btn w-100'
                                    disabled={!isFormValid()}
                                    style={{
                                        background: isFormValid() ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' : '#95a5a6',
                                        border: 'none',
                                        padding: '13px',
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
                                    Create Account
                                </button>
                                <div className="text-center mt-4">
                                    <small style={{ color: '#7f8c8d', fontSize: '13px' }}>
                                        Already have an account? <a href="/" style={{ color: '#2c3e50', textDecoration: 'none', fontWeight: '600' }}>Sign in</a>
                                    </small>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
};

export default SignUpScreen;