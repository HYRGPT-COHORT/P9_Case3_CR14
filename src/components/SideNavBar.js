import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { getIssuesByAssignee } from '../services/IssueService'

const SideNavBar = () => {
    const { user } = useContext(AuthContext);

    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                // setLoading(true);
                const response = await getIssuesByAssignee(user?.userId);
                setIssues(Array.isArray(response) ? response : [response]);
            } catch (error) {
                setIssues([]);
            }
        };

        fetchIssues();
    }, [user?.userId]);

    const linkStyle = {
        display: 'block',
        padding: '15px 20px',
        color: '#2c3e50',
        textDecoration: 'none',
        borderRadius: '8px',
        margin: '5px 10px',
        transition: 'all 0.3s ease'
    }

    return (
        <div style={{
            height: '100%',
            background: '#f8f9fa',
            borderRight: '1px solid #dfe4ea',
            paddingTop: '20px'
        }}>
            {user && user.role === 0 && (
                <div>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 10px',
                        marginBottom: '20px',
                        borderBottom: '1px solid #dfe4ea'
                    }}>
                        {user.profile ? (
                            <img
                                src={user.profile}
                                alt="Profile"
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    border: '3px solid #2c3e50',
                                    marginBottom: '10px'
                                }}
                            />
                        ) : (
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 10px',
                                border: '3px solid #2c3e50'
                            }}>
                                <i className="bi bi-person-fill" style={{ fontSize: '40px', color: 'white' }}></i>
                            </div>
                        )}
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#2c3e50' }}>
                            {user.name}
                            <div style={{ fontSize: '12px', fontWeight: '400', color: '#7f8c8d' }}>{user.email}</div>
                        </div>
                    </div>
                    <Link to="/project-owner" style={linkStyle}
                        onMouseEnter={(e) => { e.target.style.background = '#e8ecef'; }}
                        onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
                        <i className="bi bi-house-door me-2"></i> Dashboard
                    </Link>
                    <Link to="/create-project" style={linkStyle}
                        onMouseEnter={(e) => { e.target.style.background = '#e8ecef'; }}
                        onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
                        <i className="bi bi-plus-circle me-2"></i> Create Project
                    </Link>
                    <Link to="/create-issue" style={linkStyle}
                        onMouseEnter={(e) => { e.target.style.background = '#e8ecef'; }}
                        onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
                        <i className="bi bi-plus-square me-2"></i> Create Issue
                    </Link>
                </div>
            )}

            {/* Assignee Menu */}
            {user && user.role === 1 && (
                <div>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 10px',
                        marginBottom: '20px',
                        borderBottom: '1px solid #dfe4ea'
                    }}>
                        {user.profile ? (
                            <img
                                src={user.profile}
                                alt="Profile"
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    border: '3px solid #2c3e50',
                                    marginBottom: '10px'
                                }}
                            />
                        ) : (
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 10px',
                                border: '3px solid #2c3e50'
                            }}>
                                <i className="bi bi-person-fill" style={{ fontSize: '40px', color: 'white' }}></i>
                            </div>
                        )}
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#2c3e50' }}>
                            {user.name || user.email}
                        </div>
                    </div>
                    <Link to="/assignee" style={linkStyle}
                        onMouseEnter={(e) => { e.target.style.background = '#e8ecef'; }}
                        onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
                        <i className="bi bi-speedometer2 me-2"></i> My Dashboard
                    </Link>
                    <div style={{
                        margin: '10px',
                        padding: '15px',
                        background: '#e8ecef',
                        borderRadius: '8px',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '5px' }}>
                            Issues Assigned: 
                        </div>
                        <div style={{ fontSize: '24px', fontWeight: '700', color: '#2c3e50' }}>
                            {issues.length}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SideNavBar