import React, { useContext, useRef, useState } from 'react'
import SideNavBar from './SideNavBar'
import NavBar from './NavBar'
import { addProject } from '../services/projectService';
import { AuthContext } from '../context/AuthContext';

const CreateProjectScreen = () => {

  const { user } = useContext(AuthContext);

  const projectNameRef = useRef();

  const startDateRef = useRef();

  const endDateRef = useRef();

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState(false);

  const [startDate, setStartDate] = useState('');

  const isFormValid = () => {
    return user && user.userId &&
           projectNameRef.current?.value && 
           startDateRef.current?.value && 
           endDateRef.current?.value &&
           endDateRef.current.value > startDateRef.current.value;
  };

  const validate = () => {
    const newErrors = {};
    if (!projectNameRef.current.value) {
      newErrors.projectName = "Project Name is required";
    }
    if (!startDateRef.current.value) {
      newErrors.startDate = "Start Date is required";
    }
    if (!endDateRef.current.value) {
      newErrors.endDate = "End Date is required";
    } else if (startDateRef.current.value && endDateRef.current.value <= startDateRef.current.value) {
      newErrors.endDate = "End Date must be after Start Date";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const project = {
      projectName: projectNameRef.current.value,
      projectOwner: user.userId,
      startDate: startDateRef.current.value,
      endDate: endDateRef.current.value
    }

    // console.log('Sending project data:', project);

    try {
      const projectAdded = await addProject(project);
      // console.log('Project added successfully:', projectAdded);
      setSuccess(true);
      e.target.reset();
    } catch (error) {
      // console.error('Error creating project:', error);
      const errorMessage = error.response?.data || error.message || 'Unknown error';
      // console.error('Error response:', errorMessage);
      alert(`Failed to create project: ${errorMessage}`);
    }
  }


  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ padding: '30px' }}>
          <div style={{
            maxWidth: '700px',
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
                  <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>
                </svg>
              </div>
              <h2 style={{ color: '#2c3e50', fontSize: '24px', fontWeight: 'bold', marginBottom: '6px' }}>Create New Project</h2>
              <p style={{ color: '#7f8c8d', fontSize: '14px', margin: 0 }}>Fill in the project details below</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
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
                  ✓ Project created successfully!
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: '8px'
                }}>Project Name</label>
                <input 
                  type="text" 
                  ref={projectNameRef}
                  placeholder="Enter project name"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#f8f9fa',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2c3e50'; e.target.style.backgroundColor = '#ffffff'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#dfe4ea'; e.target.style.backgroundColor = '#f8f9fa'; }}
                />
                {errors.projectName && (
                  <span style={{ color: '#dc3545', fontSize: '13px', marginTop: '5px', display: 'block' }}>
                    {errors.projectName}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: '8px'
                }}>Project Owner</label>
                <input 
                  type="text" 
                  value={user?.name || user?.userId || ''} 
                  readOnly
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#e9ecef',
                    color: '#6c757d',
                    cursor: 'not-allowed'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: '8px'
                }}>Start Date</label>
                <input 
                  type="date" 
                  ref={startDateRef}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#f8f9fa',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2c3e50'; e.target.style.backgroundColor = '#ffffff'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#dfe4ea'; e.target.style.backgroundColor = '#f8f9fa'; }}
                />
                {errors.startDate && (
                  <span style={{ color: '#dc3545', fontSize: '13px', marginTop: '5px', display: 'block' }}>
                    {errors.startDate}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: '8px'
                }}>End Date</label>
                <input 
                  type="date" 
                  ref={endDateRef}
                  min={startDate || ''}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1.5px solid #dfe4ea',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#f8f9fa',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2c3e50'; e.target.style.backgroundColor = '#ffffff'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#dfe4ea'; e.target.style.backgroundColor = '#f8f9fa'; }}
                />
                {errors.endDate && (
                  <span style={{ color: '#dc3545', fontSize: '13px', marginTop: '5px', display: 'block' }}>
                    {errors.endDate}
                  </span>
                )}
              </div>

              <button 
                type="submit"
                disabled={!isFormValid()}
                style={{
                  width: '100%',
                  background: isFormValid() ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' : '#95a5a6',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '15px',
                  fontWeight: '600',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(44, 62, 80, 0.3)',
                  cursor: isFormValid() ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s ease',
                  opacity: isFormValid() ? 1 : 0.6
                }}
                onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 16px rgba(44, 62, 80, 0.4)'; }}
                onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.3)'; }}
              >
                Create Project
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default CreateProjectScreen