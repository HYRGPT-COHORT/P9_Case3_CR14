import React, { useContext, useState, useEffect } from 'react'
import SideNavBar from './SideNavBar'
import NavBar from './NavBar'
import { addIssue } from '../services/IssueService';
import { AuthContext } from '../context/AuthContext';
import { getAllAssignees } from '../services/userService';
import { getProjectsByOwner } from '../services/projectService';

const CreateIssueScreen = () => {

  const { user } = useContext(AuthContext);

  const [form, setForm] = useState({});

  const [fieldErrors, setFieldErrors] = useState({});

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState(null);

  const [errorMessage, setErrorMessage] = useState("");

  const [assignees, setAssignees] = useState([]);

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const assigneesData = await getAllAssignees();
      setAssignees(assigneesData);
      
      if (user?.userId) {
        try {
          const projectsData = await getProjectsByOwner(user.userId);
          setProjects(projectsData);
        } catch (error) {
          console.error('Error fetching projects:', error);
        }
      }
    };
    fetchData();
  }, [user?.userId]);

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #dfe4ea',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: '#f8f9fa',
    transition: 'all 0.3s ease',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '8px'
  };

  const isFormValid = () => {
    return form.summary && form.description && form.type && form.priority && 
           form.status && form.project && form.assignee && form.tags && 
           form.sprint && form.storyPoint;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hasErrors = Object.values(fieldErrors).some(error => error);
    if (!hasErrors) {
      const response = {
        summary: form.summary,
        description: form.description,
        type: form.type,
        priority: form.priority,
        status: form.status,
        project: parseInt(form.project),    
        assignee: parseInt(form.assignee),      
        createdBy: user.userId,                 
        tags: form.tags,
        sprint: form.sprint,
        storyPoint: parseInt(form.storyPoint)
      };
      const result = await addIssue(response);
      // console.log('Sending issue data:', JSON.stringify(response, null, 2));

      if (result.success) {
        setSuccess(true);
        setError(false);
        setErrorMessage("");
        setForm({});
        setTimeout(() => setSuccess(false), 3000);

      }
      else {
        setSuccess(false);
        setError(true);
        setErrorMessage("Please fix the errors in the form before submitting.");
      }
    }
    else {
      setSuccess(false);
      setError(true);
      setErrorMessage("Please fix the errors in the form before submitting.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setFieldErrors({ ...fieldErrors, [name]: "" });
  }

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = getFieldError(name, value);
    setFieldErrors({ ...fieldErrors, [name]: error });

  }

  const getFieldError = (name, value) => {
    switch (name) {
      case 'summary':
        if (!value) return "Summary is required";
        break;
      case 'type':
        if (!value) return "Type is required";
        break;
      case 'project':
        if (!value) return "Project is required";
        break;
      case 'priority':
        if (!value) return "Priority is required";
        break;
      case 'description':
        if (!value) return "Description is required";
        break;
      case 'assignee':
        if (!value) return "Assignee is required";
        break;
      case 'tags':
        if (!value) return "Tags are required";
        break;
      case 'sprint':
        if (!value) return "Sprint is required";
        break;
      case 'storyPoint':
        if (!value) return "Story Point is required";
        break;
      case 'status':
        if (!value) return "Status is required";
        break;
      default:
        break;
    }
    return "";
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ padding: '30px' }}>
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            background: '#ffffff',
            padding: '35px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            border: 'none'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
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
                  <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h2 style={{ color: '#2c3e50', fontSize: '24px', fontWeight: 'bold', marginBottom: '6px' }}>Create New Issue</h2>
              <p style={{ color: '#7f8c8d', fontSize: '14px', margin: 0 }}>Fill in the issue details below</p>
            </div>

            <form onSubmit={handleSubmit}>
              {success && (
                <div style={{
                  padding: '12px 16px',
                  marginBottom: '20px',
                  backgroundColor: '#d4edda',
                  color: '#155724',
                  borderRadius: '8px',
                  fontSize: '14px',
                  border: '1px solid #c3e6cb'
                }}>
                  ✓ Issue Created Successfully!
                </div>
              )}
              {error && (
                <div style={{
                  padding: '12px 16px',
                  marginBottom: '20px',
                  backgroundColor: '#f8d7da',
                  color: '#721c24',
                  borderRadius: '8px',
                  fontSize: '14px',
                  border: '1px solid #f5c6cb'
                }}>
                  {errorMessage}
                </div>
              )}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Summary:</label>
              <input
                type="text"
                value={form.summary || ''}
                name='summary'
                onChange={handleChange}
                placeholder="Summarize your issue.."
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              />
              {fieldErrors.summary && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.summary}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Type:</label>
              <select
                value={form.type || ''}
                name='type'
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              >
                <option value="">-- What's the issue type? --</option>
                <option value="BUG">Bug</option>
                <option value="FEATURE">Feature</option>
                <option value="TASK">Task</option>
              </select>
              {fieldErrors.type && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.type}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Project:</label>
              <select
                value={form.project || ''}
                name='project'
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              >
                <option value="">-- Pick your Project.. --</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.projectName}
                  </option>
                ))}
              </select>
              {fieldErrors.project && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.project}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Priority:</label>
              <select
                value={form.priority || ''}
                name='priority'
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              >
                <option value="">-- What's the priority? --</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
              {fieldErrors.priority && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.priority}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Description:</label>
              <textarea
                value={form.description || ''}
                name='description'
                onChange={handleChange}
                placeholder="Enter the issue description.."
                style={{
                  ...inputStyle,
                  minHeight: '100px',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              />
              {fieldErrors.description && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.description}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Assignee:</label>
              <select
                value={form.assignee || ''}
                name='assignee'
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              >
                <option value="">-- Whose responsibility? --</option>
                {assignees.map((assignee) => (
                  <option key={assignee.userId} value={assignee.userId}>
                    {assignee.name} ({assignee.email})
                  </option>
                ))}
              </select>
              {fieldErrors.assignee && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.assignee}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Project Owner:</label>
              <input 
                type="text" 
                value={user.userId} 
                readOnly 
                style={{
                  ...inputStyle,
                  backgroundColor: '#ecf0f1',
                  cursor: 'not-allowed',
                  color: '#7f8c8d'
                }}
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Tags:</label>
              <input
                type="text"
                value={form.tags || ''}
                name='tags'
                onChange={handleChange}
                placeholder="Enter tags (comma-separated).."
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              />
              {fieldErrors.tags && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.tags}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Sprint:</label>
              <input
                type="text"
                value={form.sprint || ''}
                name='sprint'
                onChange={handleChange}
                placeholder="Enter the sprint name.."
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              />
              {fieldErrors.sprint && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.sprint}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Story Point:</label>
              <input
                type="number"
                value={form.storyPoint || ''}
                name='storyPoint'
                onChange={handleChange}
                placeholder="Enter the story point.."
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              />
              {fieldErrors.storyPoint && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.storyPoint}</span>}
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Status:</label>
              <select
                value={form.status || ''}
                name='status'
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c3e50';
                  e.target.style.backgroundColor = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#dfe4ea';
                  e.target.style.backgroundColor = '#f8f9fa';
                  handleBlur(e);
                }}
              >
                <option value="">-- What's the status of the issue? --</option>
                <option value="TO_DO">To_Do</option>
                <option value="DEVELOPMENT">Development</option>
                <option value="TESTING">Testing</option>
                <option value="COMPLETED">Completed</option>
              </select>
              {fieldErrors.status && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.status}</span>}
            </div>
            <button 
              type="submit" 
              disabled={!isFormValid()}
              style={{
                width: '100%',
                padding: '12px',
                background: isFormValid() ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' : '#95a5a6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: isFormValid() ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)',
                marginTop: '10px',
                opacity: isFormValid() ? 1 : 0.6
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
              Create Issue
            </button>
          </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default CreateIssueScreen