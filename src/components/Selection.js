import React from 'react'

const Selection = ({ projects, selectedProject, onProjectSelect, loading }) => {
    return (
        <div>
            <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#2c3e50',
                marginBottom: '10px'
            }}>
                Select Project
            </label>
            <select
                value={selectedProject}
                onChange={(e) => onProjectSelect(e.target.value)}
                disabled={loading}
                style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: loading ? '#e9ecef' : '#f8f9fa',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    color: '#2c3e50',
                    fontWeight: '500'
                }}
                onFocus={(e) => { 
                    if (!loading) {
                        e.target.style.borderColor = '#2c3e50'; 
                        e.target.style.backgroundColor = '#ffffff'; 
                    }
                }}
                onBlur={(e) => { 
                    e.target.style.borderColor = '#dfe4ea'; 
                    e.target.style.backgroundColor = '#f8f9fa'; 
                }}
            >
                <option value="">-- Select a project --</option>
                {projects && projects.map((project) => (
                    <option key={String(project.id)} value={project.id}>
                        {project.projectName}
                    </option>
                ))}
            </select>

            {loading && (
                <p style={{ 
                    marginTop: '12px', 
                    color: '#7f8c8d', 
                    fontSize: '13px',
                    fontStyle: 'italic' 
                }}>
                    <i className="bi bi-hourglass-split"></i> Loading projects...
                </p>
            )}
            {!loading && projects.length === 0 && (
                <p style={{ 
                    marginTop: '12px', 
                    color: '#e74c3c', 
                    fontSize: '13px',
                    padding: '12px',
                    backgroundColor: '#fee',
                    borderRadius: '6px',
                    border: '1px solid #fcc'
                }}>
                    <i className="bi bi-exclamation-circle"></i> No projects found. Create a project to get started.
                </p>
            )}
        </div>
    )
};

export default Selection;