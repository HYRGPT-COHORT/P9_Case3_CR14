import React, { useState, useContext, useEffect } from 'react'
import NavBar from './NavBar'
import SideNavBar from './SideNavBar'
import { getProjectsByOwner } from '../services/projectService';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import IssuesByProject from './IssuesByProject';
import Selection from './Selection';

const ProjectOwnerDashboard = () => {

  const { user } = useContext(AuthContext);

  const [projects, setProjects] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch projects for the project owner
    const fetchProjects = async () => {
      if (!user || !user.userId) {
        return;
      }

      try {
        setLoading(true);
        const data = await getProjectsByOwner(user.userId);
        setProjects(Array.isArray(data) ? data : [data]);
      } catch (error) {
        console.error('Error response:', error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [user]);

  const selectedProjectData = projects.find(p => p.id === parseInt(selectedProject));

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ padding: '30px' }}>
          {/* Header Section */}
          <div style={{
            background: '#ffffff',
            padding: '20px 30px',
            borderRadius: '12px',
            marginBottom: '25px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h1 style={{ 
                color: '#2c3e50', 
                fontSize: '26px', 
                fontWeight: '700', 
                margin: '0 0 4px 0' 
              }}>
                Project Dashboard
              </h1>
              <p style={{ 
                color: '#7f8c8d', 
                fontSize: '14px', 
                margin: 0 
              }}>
                Manage and track your projects
              </p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
              borderRadius: '8px',
              color: 'white'
            }}>
              <i className="bi bi-person-circle" style={{ fontSize: '20px' }}></i>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.8 }}>Project Owner</div>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>{user?.name}</div>
              </div>
            </div>
          </div>

          {/* Project Selection */}
          <div style={{
            background: '#ffffff',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '25px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
          }}>
            <Selection
              projects={projects}
              selectedProject={selectedProject}
              onProjectSelect={setSelectedProject}
              loading={loading}
            />
          </div>

          {/* Issues Section */}
          {selectedProjectData ? (
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
            }}>
              <IssuesByProject
                projectId={selectedProjectData.id}
                projectName={selectedProjectData.projectName}
              />
            </div>
          ) : (
            !loading && projects.length > 0 && (
              <div style={{
                background: '#ffffff',
                padding: '40px',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                textAlign: 'center',
                color: '#7f8c8d'
              }}>
                <i className="bi bi-folder2-open" style={{ fontSize: '48px', marginBottom: '16px', display: 'block', opacity: 0.5 }}></i>
                <p style={{ fontSize: '16px', margin: 0 }}>Select a project to view its issues</p>
              </div>
            )
          )}
        </main>
      </div>
    </div>
  )
}

export default ProjectOwnerDashboard