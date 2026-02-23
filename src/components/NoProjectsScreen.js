import React, { useState, useContext, useEffect } from 'react'
import NavBar from './NavBar'
import SideNavBar from './SideNavBar'
import { getProjectsByOwner } from '../services/projectService';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import IssuesByProject from './IssuesByProject';
import Selection from './Selection';

const NoProjectsScreen = () => {

  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ padding: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
          <div style={{
            textAlign: 'center',
            background: '#ffffff',
            padding: '50px 60px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: '#fff3cd',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              border: '3px solid #ffc107'
            }}>
              <i className="bi bi-folder-x" style={{ fontSize: '40px', color: '#ffc107' }}></i>
            </div>
            <h2 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#ffc107',
              marginBottom: '12px'
            }}>
              No Projects Found
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#7f8c8d',
              marginBottom: '30px',
              lineHeight: '1.6'
            }}>
              You haven't created any projects yet.<br />
              Get started by creating your first project!
            </p>
            <button
              onClick={() => navigate('/create-project')}
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(44, 62, 80, 0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.2)';
              }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Project
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}

export default NoProjectsScreen ;