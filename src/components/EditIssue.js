import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SideNavBar from './SideNavBar'
import NavBar from './NavBar'
import { getIssueById, updateIssue } from '../services/IssueService';
import { AuthContext } from '../context/AuthContext';

const EditIssue = () => {

  const { id } = useParams();
  
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();
  
  const [form, setForm] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const [error, setError] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [loading, setLoading] = useState(true);

  const [isAssignee, setIsAssignee] = useState(false);
  const [isProjectOwner, setIsProjectOwner] = useState(false);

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

  const disabledInputStyle = {
    ...inputStyle,
    backgroundColor: '#ecf0f1',
    cursor: 'not-allowed',
    color: '#7f8c8d'
  };

  useEffect(() => {
    const fetchIssue = async () => {
      try {
        setLoading(true);
        const issueData = await getIssueById(id);
        setForm({
          summary: issueData.summary || '',
          description: issueData.description || '',
          type: issueData.type || '',
          priority: issueData.priority || '',
          status: issueData.status || '',
          project: issueData.project || '',
          assignee: issueData.assignee || '',
          tags: issueData.tags || '',
          sprint: issueData.sprint || '',
          storyPoint: issueData.storyPoint || ''
        });

        setIsAssignee(issueData.assignee === user.userId);
        
        const isCreator = issueData.createdBy === user.userId;
        const hasOwnerRole = user.role === 0;
        setIsProjectOwner(isCreator || hasOwnerRole);

      } catch (err) {
        // console.error('Error fetching issue:', err);
        setError(true);
        setErrorMessage('Failed to load issue data');
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [id, user.userId, user.role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const hasErrors = Object.values(fieldErrors).some(error => error);
    if (!hasErrors) {
      const updateData = {
        summary: form.summary,
        description: form.description,
        type: form.type,
        priority: form.priority,
        status: form.status,
        project: parseInt(form.project),    
        assignee: parseInt(form.assignee),      
        tags: form.tags,
        sprint: form.sprint,
        storyPoint: parseInt(form.storyPoint)
      };

      // console.log('Updating issue data:', JSON.stringify(updateData, null, 2));

      const result = await updateIssue(id, updateData);

      if (result.success) {
        setSuccess(true);
        setError(false);
        setErrorMessage("");
        setTimeout(() => {
          navigate(`/view-issue/${id}`);
        }, 2000);
      } else {
        setSuccess(false);
        setError(true);
        setErrorMessage(result.error || "Failed to update issue");
      }
    } else {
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
    if (isAssignee && !isProjectOwner && name !== 'status') {
      return ""; 
    }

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

  const isFieldDisabled = (fieldName) => {
    if (isAssignee && !isProjectOwner) {
      return fieldName !== 'status';
    }
    return false;
  };

  const isFormValid = () => {
    if (isAssignee && !isProjectOwner) {
      return form.status;
    }
    return form.summary && form.description && form.type && form.priority && 
           form.status && form.project && form.assignee && form.tags && 
           form.sprint && form.storyPoint;
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
        <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
          <SideNavBar />
        </aside>
        <div style={{ flex: 1 }}>
          <NavBar />
          <main style={{ padding: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              background: '#ffffff',
              padding: '35px',
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              textAlign: 'center',
              color: '#2c3e50'
            }}>
              <p>Loading issue data...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!isAssignee && !isProjectOwner) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
        <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
          <SideNavBar />
        </aside>
        <div style={{ flex: 1 }}>
          <NavBar />
          <main style={{ padding: '30px' }}>
            <div style={{
              maxWidth: '600px',
              margin: '0 auto',
              background: '#ffffff',
              padding: '35px',
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <h2 style={{ color: '#2c3e50', marginBottom: '16px' }}>Access Denied</h2>
              <p style={{ color: '#7f8c8d', marginBottom: '24px' }}>You don't have permission to edit this issue.</p>
              <button 
                onClick={() => navigate(`/view-issue/${id}`)}
                style={{
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)'
                }}
              >
                ← Back to Issue
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ padding: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <button 
              onClick={() => navigate(`/view-issue/${id}`)}
              style={{
                padding: '8px 16px',
                background: '#ffffff',
                color: '#2c3e50',
                border: '1.5px solid #dfe4ea',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = '#2c3e50';
                e.target.style.backgroundColor = '#f8f9fa';
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = '#dfe4ea';
                e.target.style.backgroundColor = '#ffffff';
              }}
            >
              ← Back to Issue
            </button>
          </div>
          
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
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
              </div>
              <h2 style={{ color: '#2c3e50', fontSize: '24px', fontWeight: 'bold', marginBottom: '6px' }}>Edit Issue #{id}</h2>
              <p style={{ color: '#7f8c8d', fontSize: '14px', margin: 0 }}>Update issue details below</p>
            </div>

            <form onSubmit={handleSubmit}>
              {isAssignee && !isProjectOwner && (
                <div style={{ 
                  padding: '12px 16px', 
                  backgroundColor: '#fff3cd', 
                  color: '#856404',
                  marginBottom: '20px', 
                  borderRadius: '8px',
                  fontSize: '14px',
                  border: '1px solid #ffeeba'
                }}>
                  <strong>Note:</strong> As an assignee, you can only update the status of this issue.
                </div>
              )}
              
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
                  ✓ Issue Updated Successfully!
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
                  disabled={isFieldDisabled('summary')}
                  style={isFieldDisabled('summary') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('summary')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('summary')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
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
                  disabled={isFieldDisabled('type')}
                  style={isFieldDisabled('type') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('type')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('type')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                >
                  <option value="">What type of issue is this?</option>
                  <option value="BUG">Bug</option>
                  <option value="FEATURE">Feature</option>
                  <option value="TASK">Task</option>
                </select>
                {fieldErrors.type && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.type}</span>}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Project ID:</label>
                <input
                  type="number"
                  value={form.project || ''}
                  name='project'
                  onChange={handleChange}
                  placeholder="Enter the project ID.."
                  disabled={isFieldDisabled('project')}
                  style={isFieldDisabled('project') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('project')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('project')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                />
                {fieldErrors.project && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.project}</span>}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Priority:</label>
                <select
                  value={form.priority || ''}
                  name='priority'
                  onChange={handleChange}
                  disabled={isFieldDisabled('priority')}
                  style={isFieldDisabled('priority') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('priority')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('priority')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                >
                  <option value="">-- Select Priority --</option>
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
                  rows="4"
                  disabled={isFieldDisabled('description')}
                  style={{
                    ...(isFieldDisabled('description') ? disabledInputStyle : inputStyle),
                    minHeight: '100px',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                  onFocus={(e) => {
                    if (!isFieldDisabled('description')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('description')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                />
                {fieldErrors.description && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.description}</span>}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Assignee ID:</label>
                <input
                  type="number"
                  value={form.assignee || ''}
                  name='assignee'
                  onChange={handleChange}
                  placeholder="Enter the assignee ID.."
                  disabled={isFieldDisabled('assignee')}
                  style={isFieldDisabled('assignee') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('assignee')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('assignee')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                />
                {fieldErrors.assignee && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.assignee}</span>}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Tags:</label>
                <input
                  type="text"
                  value={form.tags || ''}
                  name='tags'
                  onChange={handleChange}
                  placeholder="Enter tags (comma-separated).."
                  disabled={isFieldDisabled('tags')}
                  style={isFieldDisabled('tags') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('tags')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('tags')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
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
                  disabled={isFieldDisabled('sprint')}
                  style={isFieldDisabled('sprint') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('sprint')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('sprint')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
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
                  placeholder="Story point for the issue.."
                  disabled={isFieldDisabled('storyPoint')}
                  style={isFieldDisabled('storyPoint') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('storyPoint')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('storyPoint')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                />
                {fieldErrors.storyPoint && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.storyPoint}</span>}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  Status: {isAssignee && !isProjectOwner && <span style={{ color: '#27ae60', fontWeight: 'bold' }}> (Editable)</span>}
                </label>
                <select
                  value={form.status || ''}
                  name='status'
                  onChange={handleChange}
                  disabled={isFieldDisabled('status')}
                  style={isFieldDisabled('status') ? disabledInputStyle : inputStyle}
                  onFocus={(e) => {
                    if (!isFieldDisabled('status')) {
                      e.target.style.borderColor = '#2c3e50';
                      e.target.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onBlur={(e) => {
                    if (!isFieldDisabled('status')) {
                      e.target.style.borderColor = '#dfe4ea';
                      e.target.style.backgroundColor = '#f8f9fa';
                    }
                    handleBlur(e);
                  }}
                >
                  <option value="">What is the current status?</option>
                  <option value="TO_DO">To Do</option>
                  <option value="DEVELOPMENT">Development</option>
                  <option value="TESTING">Testing</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                {fieldErrors.status && <span style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px', display: 'block' }}>{fieldErrors.status}</span>}
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  type="submit" 
                  disabled={!isFormValid()}
                  style={{
                    flex: 1,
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
                  Update Issue
                </button>
                <button 
                  type="button" 
                  onClick={() => navigate(`/view-issue/${id}`)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#ffffff',
                    color: '#2c3e50',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.borderColor = '#2c3e50';
                    e.target.style.backgroundColor = '#f8f9fa';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.borderColor = '#dfe4ea';
                    e.target.style.backgroundColor = '#ffffff';
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default EditIssue